import fs from 'node:fs';
import zlib from 'node:zlib';

const PALETTE = [
  '#19151B', '#251824', '#322032', '#452437', '#592A43', '#71344F', '#833F60',
  '#181C29', '#222837', '#2F364A', '#41485D',
  '#2C211F', '#44322D', '#604639', '#775843',
  '#714326', '#B78339', '#E2B957', '#F2D38B',
  '#124453', '#157487', '#2598AA', '#5CBACA', '#A2E4DE',
].map(h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16), h]);

function readPng(p) {
  const b = fs.readFileSync(p); let o = 8, w=0, h=0, ct=0; const idat = [];
  while (o < b.length) {
    const l = b.readUInt32BE(o), t = b.toString('ascii', o+4, o+8), d = b.subarray(o+8, o+8+l);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    else if (t === 'IDAT') idat.push(d);
    o += 12 + l;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), bpp = ct===6?4:3, s = w*bpp, px = new Uint8Array(w*h*4), pr = new Uint8Array(s), cu = new Uint8Array(s);
  let k = 0;
  for (let y=0; y<h; y++) {
    const f = raw[k++];
    for (let i=0; i<s; i++) {
      const x = raw[k++], a = i>=bpp?cu[i-bpp]:0, bv = pr[i], c = i>=bpp?pr[i-bpp]:0;
      let v = x;
      if (f===1) v=(x+a)&255; else if (f===2) v=(x+bv)&255; else if (f===3) v=(x+((a+bv)>>1))&255;
      else if (f===4) { const pa=Math.abs(bv-c), pb=Math.abs(a-c), pc=Math.abs(a+bv-2*c); v=(x+(pa<=pb&&pa<=pc?a:pb<=pc?bv:c))&255; }
      cu[i]=v;
    }
    for (let x=0; x<w; x++) {
      const i = (y*w+x)*4;
      px[i]=cu[x*bpp]; px[i+1]=cu[x*bpp+1]; px[i+2]=cu[x*bpp+2]; px[i+3]=ct===6?cu[x*bpp+3]:255;
    }
    pr.set(cu);
  }
  return {w, h, px};
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}

function writePng(path, w, h, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  const rows = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    rows[y * (w * 4 + 1)] = 0;
    Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(rows, y * (w * 4 + 1) + 1);
  }
  const idat = zlib.deflateSync(rows);
  const sig = Buffer.from([137,80,78,71,13,10,26,10]);
  fs.writeFileSync(path, Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]));
}

function nearestPal(r, g, b) {
  let best = 0, bestD = 1e12;
  for (let i = 0; i < PALETTE.length; i++) {
    const [pr, pg, pb] = PALETTE[i];
    const dr = r - pr, dg = g - pg, db = b - pb;
    const d = 2*dr*dr + 4*dg*dg + 3*db*db;
    if (d < bestD) { bestD = d; best = i; }
  }
  return best;
}

function convert(inPath, outPath) {
  const {w, h, px} = readPng(inPath);
  const bg = [px[0], px[1], px[2]];
  const isBg = (i) => Math.abs(px[i]-bg[0]) + Math.abs(px[i+1]-bg[1]) + Math.abs(px[i+2]-bg[2]) <= 45;
  const vis = new Uint8Array(w*h);
  const q = new Int32Array(w*h); let qh=0, qt=0;
  for (let x=0; x<w; x++) { q[qt++]=x; q[qt++]=(h-1)*w+x; }
  for (let y=1; y<h-1; y++) { q[qt++]=y*w; q[qt++]=y*w+w-1; }
  while (qh<qt) {
    const p = q[qh++]; if (vis[p]) continue;
    if (!isBg(p*4)) continue;
    vis[p]=1;
    const x=p%w, y=(p/w)|0;
    if (x>0 && !vis[p-1]) q[qt++]=p-1;
    if (x+1<w && !vis[p+1]) q[qt++]=p+1;
    if (y>0 && !vis[p-w]) q[qt++]=p-w;
    if (y+1<h && !vis[p+w]) q[qt++]=p+w;
  }
  let mnX=w, mxX=-1, mnY=h, mxY=-1;
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) if (!vis[y*w+x]) {
    if (x<mnX) mnX=x; if (x>mxX) mxX=x; if (y<mnY) mnY=y; if (y>mxY) mxY=y;
  }
  const srcH = mxY - mnY + 1;
  const srcW = mxX - mnX + 1;
  const dstH = 157; // y=7..163 exact height of FRONT/BACK
  const scale = srcH / dstH;
  const dstW = Math.round(srcW / scale);
  const offX = Math.floor((100 - dstW) / 2);
  const offY = 7;

  const out = new Uint8Array(100 * 172 * 4);
  for (let dy = 0; dy < dstH; dy++) {
    for (let dx = 0; dx < dstW; dx++) {
      const tx = offX + dx, ty = offY + dy;
      if (tx < 0 || tx >= 100 || ty < 0 || ty >= 172) continue;
      // Sample center 60% of the source cell and pick majority palette index
      const x0 = Math.floor(mnX + (dx + 0.2) * scale);
      const x1 = Math.max(x0, Math.floor(mnX + (dx + 0.8) * scale));
      const y0 = Math.floor(mnY + (dy + 0.2) * scale);
      const y1 = Math.max(y0, Math.floor(mnY + (dy + 0.8) * scale));
      let bgCnt = 0, fgCnt = 0;
      const counts = new Int32Array(PALETTE.length);
      for (let sy = y0; sy <= y1; sy++) {
        for (let sx = x0; sx <= x1; sx++) {
          if (sx < 0 || sx >= w || sy < 0 || sy >= h) { bgCnt++; continue; }
          if (vis[sy * w + sx]) { bgCnt++; continue; }
          const i = (sy * w + sx) * 4;
          const r = px[i], g = px[i+1], b = px[i+2];
          // Check anti-aliased background fringe near neutral gray
          const maxC = Math.max(r,g,b), minC = Math.min(r,g,b);
          if (Math.abs(r-bg[0])+Math.abs(g-bg[1])+Math.abs(b-bg[2]) <= 55 && (maxC - minC) < 16) {
            bgCnt++; continue;
          }
          fgCnt++;
          counts[nearestPal(r, g, b)]++;
        }
      }
      if (fgCnt > bgCnt) {
        let bestIdx = 0, bestC = -1;
        for (let k = 0; k < counts.length; k++) if (counts[k] > bestC) { bestC = counts[k]; bestIdx = k; }
        const [pr, pg, pb] = PALETTE[bestIdx];
        const oi = (ty * 100 + tx) * 4;
        out[oi] = pr; out[oi+1] = pg; out[oi+2] = pb; out[oi+3] = 255;
      }
    }
  }
  writePng(outPath, 100, 172, out);
  console.log(`${inPath} -> ${outPath}: dst=${dstW}x${dstH} at (${offX},${offY}), scale=${scale.toFixed(3)}`);
}

convert('_arquivo/mago_wip/mago-right-concept.png', '_arquivo/mago_wip/mago-right-raw1x.png');
convert('_arquivo/mago_wip/mago-left-concept.png', '_arquivo/mago_wip/mago-left-raw1x.png');
