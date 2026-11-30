# Diagnóstico da build local

Teste no Windows com a build local `3e7081c`. Observei a entrada, o menu offline e os primeiros segundos da onda 1 com arco. Na ocasião, a branch `main` no GitHub apontava para `155a339` e o `git pull --ff-only` falhou por permissão na pasta da cópia local.

As observações abaixo descrevem a versão examinada. A [proposta de combate](jogabilidade.md) e a [direção de arte](referencias-pinterest.md) registram as decisões e ideias do projeto.

## Entrada e menu

O chapéu acima do título dá à tela uma forma própria. A tipografia pixel também estabelece um ponto de continuidade com o HUD. Na entrada, o formulário e os retângulos escuros dominam a composição. No menu offline, o botão de nova partida tem destaque claro, enquanto o painel do ranking vazio ocupa boa parte da lateral direita e chama atenção para a mensagem vermelha de erro. Há pouco da cor e da ação da partida nessa primeira impressão.

## Arena e combate

A abertura da primeira onda mostra um piso de grama com detalhe fino espalhado de maneira uniforme. Isso dá textura, mas poucos pontos de orientação no enquadramento inicial. O chapéu azul ajuda a localizar o personagem. Os inimigos marrons têm pequenos pontos alaranjados e a massa escura do corpo fica menos evidente em cima da grama. A flecha alongada com extremidade clara aparece como um sinal de ação bem definido. É uma boa referência interna para a leitura de outros ataques.

O HUD divulga vida, experiência, onda e equipamento em áreas distintas. Na cena testada, as caixas escuras oferecem leitura estável nos cantos. Vale observar nas referências como moldura, ícones e feedback podem aproximar essa interface dos materiais e das formas do mundo.

## Animação a investigar

O manifesto do Tattermage v8 no GitHub descreve dois frames de idle e quatro de caminhada por direção. A sessão curta permite levantar hipóteses, mas a avaliação do ritmo pede uma sequência de frames ou vídeo. Na próxima revisão, observar apoio do pé, mudança de pose, balanço secundário da roupa e o tempo entre preparação, impacto e recuperação no ataque.
