import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { execFileSync, spawn } from 'node:child_process';

const DEFAULT_WORKDIR = 'c:\\Users\\isazk\\Documents\\art-d4f';
const PROTOCOL_VERSIONS = ['2025-03-26', '2024-11-05'];

let cachedCodexBin = null;

/** Locate codex.exe from CODEX_BIN, PATH, or OpenAI.Codex Appx package. */
function findCodexBin() {
  if (cachedCodexBin && fs.existsSync(cachedCodexBin)) return cachedCodexBin;
  if (process.env.CODEX_BIN && fs.existsSync(process.env.CODEX_BIN)) {
    cachedCodexBin = process.env.CODEX_BIN;
    return cachedCodexBin;
  }
  try {
    const out = execFileSync('where.exe', ['codex'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const first = out.split(/\r?\n/).map(s => s.trim()).find(Boolean);
    if (first && fs.existsSync(first)) {
      cachedCodexBin = first;
      return cachedCodexBin;
    }
  } catch {
    // Fallback to OpenAI.Codex MSIX package lookup below.
  }
  try {
    const installLoc = execFileSync(
      'powershell.exe',
      ['-NoProfile', '-Command', '(Get-AppxPackage OpenAI.Codex | Select-Object -First 1 -ExpandProperty InstallLocation)'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true },
    ).trim();
    if (installLoc) {
      const candidate = path.join(installLoc, 'app', 'resources', 'codex.exe');
      if (fs.existsSync(candidate)) {
        cachedCodexBin = candidate;
        return cachedCodexBin;
      }
    }
  } catch {
    // Package lookup may be blocked in restricted sandboxes.
  }
  return null;
}

/** Run codex.exe with stdin input and capture stdout/stderr with timeout. */
function runCodex(bin, args, { stdinText = '', cwd = DEFAULT_WORKDIR, timeoutMs = 240000 } = {}) {
  return new Promise((resolve) => {
    const child = spawn(bin, args, {
      cwd: fs.existsSync(cwd) ? cwd : process.cwd(),
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let stdout = '';
    let stderr = '';
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill('SIGTERM');
      resolve({ code: -1, stdout, stderr: `${stderr}\nTimed out after ${timeoutMs}ms`.trim() });
    }, timeoutMs);

    child.stdout.on('data', chunk => { stdout += chunk.toString('utf8'); });
    child.stderr.on('data', chunk => { stderr += chunk.toString('utf8'); });
    child.on('error', err => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code: -1, stdout, stderr: err.message });
    });
    child.on('close', code => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code: code ?? 0, stdout, stderr });
    });

    if (stdinText) child.stdin.write(stdinText);
    child.stdin.end();
  });
}

const TOOLS = [
  {
    name: 'codex_status',
    description: 'Check local Codex CLI path, version, and ChatGPT authentication status.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'codex_exec',
    description: 'Run OpenAI Codex CLI non-interactively (including image_gen with reference images via -i) and return its final response.',
    inputSchema: {
      type: 'object',
      required: ['prompt'],
      additionalProperties: false,
      properties: {
        prompt: { type: 'string', description: 'Instructions sent to Codex via stdin.' },
        workdir: { type: 'string', description: `Working directory (default: ${DEFAULT_WORKDIR}).` },
        images: {
          type: 'array',
          items: { type: 'string' },
          description: 'Optional reference image file paths passed via -i.',
        },
        sandbox: {
          type: 'string',
          enum: ['read-only', 'workspace-write'],
          description: 'Codex sandbox mode (default: workspace-write).',
        },
        model: { type: 'string', description: 'Optional Codex model override.' },
        timeoutSeconds: {
          type: 'number',
          minimum: 10,
          maximum: 600,
          description: 'Execution timeout in seconds (default: 240).',
        },
      },
    },
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

async function handleToolCall(name, args = {}) {
  const bin = findCodexBin();
  if (!bin) {
    return { isError: true, content: [{ type: 'text', text: 'codex.exe not found on PATH or in C:\\Program Files\\WindowsApps\\OpenAI.Codex_*.' }] };
  }

  if (name === 'codex_status') {
    const ver = await runCodex(bin, ['--version'], { timeoutMs: 15000 });
    const login = await runCodex(bin, ['login', 'status'], { timeoutMs: 15000 });
    const summary = [
      `bin: ${bin}`,
      `version: ${(ver.stdout || ver.stderr).trim()}`,
      `login: ${(login.stdout || login.stderr).trim()}`,
    ].join('\n');
    return { isError: login.code !== 0, content: [{ type: 'text', text: summary }] };
  }

  if (name === 'codex_exec') {
    if (!args.prompt || typeof args.prompt !== 'string') {
      return { isError: true, content: [{ type: 'text', text: 'Missing required string argument: prompt' }] };
    }
    const workdir = args.workdir || DEFAULT_WORKDIR;
    const sandbox = args.sandbox || 'workspace-write';
    const timeoutMs = Math.max(10, Math.min(600, Number(args.timeoutSeconds) || 240)) * 1000;
    const outFile = path.join(os.tmpdir(), `codex-mcp-last-${Date.now()}-${Math.random().toString(36).slice(2)}.txt`);

    const cliArgs = ['exec', '-s', sandbox, '-C', workdir, '-o', outFile];
    if (args.model) cliArgs.push('-m', String(args.model));
    if (Array.isArray(args.images)) {
      for (const img of args.images) {
        if (typeof img === 'string' && img.trim()) cliArgs.push('-i', img.trim());
      }
    }
    cliArgs.push('-');

    const res = await runCodex(bin, cliArgs, { stdinText: args.prompt, cwd: workdir, timeoutMs });
    let lastMsg = '';
    if (fs.existsSync(outFile)) {
      lastMsg = fs.readFileSync(outFile, 'utf8').trim();
      try { fs.unlinkSync(outFile); } catch { /* ignore cleanup error */ }
    }
    const text = lastMsg || res.stdout.trim() || res.stderr.trim() || `(exit code ${res.code})`;
    const output = res.code === 0 ? text : `Codex exited with code ${res.code}\n${text}\n${res.stderr}`.trim();
    return { isError: res.code !== 0, content: [{ type: 'text', text: output }] };
  }

  return { isError: true, content: [{ type: 'text', text: `Unknown tool: ${name}` }] };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (id === undefined || id === null) return; // Notification

  try {
    if (method === 'initialize') {
      const requested = params?.protocolVersion;
      const protocolVersion = PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0];
      sendResult(id, {
        protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'codex-bridge', version: '1.0.0' },
      });
    } else if (method === 'ping') {
      sendResult(id, {});
    } else if (method === 'tools/list') {
      sendResult(id, { tools: TOOLS });
    } else if (method === 'tools/call') {
      const result = await handleToolCall(params?.name, params?.arguments);
      sendResult(id, result);
    } else {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    sendError(id, -32603, err instanceof Error ? err.message : String(err));
  }
});
