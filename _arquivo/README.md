# Arquivo Histórico de Estudos e Experimentos

Esta pasta preserva estudos, rascunhos e tentativas descartadas do projeto para consulta e **registro do que não funcionou**. Nada aqui deve ser usado diretamente no jogo ou nos manifestos ativos sem revisão.

## Lições aprendidas (o que evitar nos próximos assets)

1. **Não tentar "forçar" animação apenas girando/deformando um recorte estático** (`estudo-mago-poses-v3`, `estudo-mago-aprovado-v2`): sem redesenhar articulações, dobras e oclusões quadro a quadro, o movimento parece rígido e de papel recortado.
2. **Não pular do esboço direto para o ciclo completo sem aprovar o conceito na linha de chão** (`estudo-dupla-v1`, `mago-aprovado.png`): mudanças de proporção, altura e silhueta entre personagens precisam ser validadas lado a lado antes de animar 4 direções.
3. **Não separar lógica de câmera/escala da grade do sprite** (`estudo-mago-topdown-v4`, `cavaleiro-quadro-a-quadro`): quando a perspectiva ou a proporção do corpo foge do padrão definido, o personagem deixa de conversar com o restante da dupla e com o piso do jogo.
4. **Não misturar arquivos de integração (`.patch`, `.cmd`, `.zip`, `.lua`) dentro das pastas de arte**: scripts de geração e pacotes ficam separados das pastas de imagens e fontes editáveis.
5. **Não multiplicar pastas `v2`, `v3`, `v4` ativas no site**: mantenha apenas a versão aprovada em `imagens/personagens/<personagem>/` e mova experimentos superados para cá.

## Conteúdo arquivado

| Pasta / Arquivo | O que é | Por que foi arquivado |
| :--- | :--- | :--- |
| `mago-aprovado.png` | Conceito anterior isolado do Mago | Substituído pela arte final aprovada em `imagens/personagens/mago/conceito-final.png`. |
| `estudo-dupla-v1/` | Primeira prancha da dupla sobre grama | Substituída pela arte final da dupla em `imagens/personagens/dupla/mago-e-cavaleiro-final.jpg`. |
| `estudo-mago-v2/` | Ciclos experimentais v2 do Mago | Superado pelo modelo quadro a quadro em 4 direções. |
| `estudo-mago-aprovado-v2/` | Teste animado a partir do conceito anterior | Superado pelo modelo quadro a quadro em 4 direções. |
| `estudo-mago-poses-v3/` | Estudo frontal de poses v3 em camadas | Superado pelo modelo final de 4 direções. |
| `estudo-mago-topdown-v4/` | Experimento de câmera top-down | Descartado; leitura de silhueta pior que a vista 3/4 adotada. |
| `mago-referencia-animado/` | Referência animada intermediária | Superada pela versão final de 4 direções. |
| `mago-pixel-quadro-a-quadro-extras/` | Gifs antigos de 1 direção, `.patch`, `.cmd` e `.zip` de integração | Integração já aplicada no código do jogo; mantido só para referência. |
| `cavaleiro-quadro-a-quadro/` | Primeiro protótipo desenhado em Lua do Cavaleiro | Substituído pelo conjunto `cavaleiro-base-fiel` em `imagens/personagens/cavaleiro/`. |
| `cavaleiro-base-fiel-extras/` | Scripts `.lua`/`.cjs`, `.patch`, `.zip` e imagem bruta de integração do Cavaleiro | Integração já aplicada no código do jogo; mantido só para referência. |
