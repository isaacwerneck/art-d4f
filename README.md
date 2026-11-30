# Dungeon for Fun · Documentação do jogo

Este repositório reúne a documentação do Dungeon for Fun. O site organiza o design da jogabilidade, a direção de arte, as referências e as ferramentas do projeto. Os arquivos em `markdown/` são a fonte do conteúdo do site.

## Conteúdo

No canto superior direito, o seletor alterna entre os estudos de arte e o [inventário do jogo](markdown/jogo.md). Cada assunto do inventário tem uma aba e um índice de subtipos.

- [Jogabilidade](markdown/jogabilidade.md) — proposta de combate, papéis dos inimigos, armas e arena.
- [Referências e direção de arte](markdown/referencias-pinterest.md) — decisões visuais e referências principais.
- [Fichas de referência](markdown/fichas.md) — catálogo de imagens e análises.
- [Técnicas](markdown/tecnicas-para-estudo.md) — estudos de pixel art, animação, cenários e interface.
- [Tecnologias e integrações](markdown/tecnologias.md) — ferramentas, skills e recursos para o projeto.
- [Diagnóstico da build local](markdown/diagnostico-build-local.md) — observações sobre a versão examinada do jogo.

## Abrir e editar

No Windows, execute `abrir-relatorio.cmd`. Pelo terminal, rode `node servidor.cjs` e acesse `http://127.0.0.1:4178/`. O editor do site grava nos arquivos Markdown.

Para consultar sem servidor, abra `index.html`. Após editar os Markdown, rode `node servidor.cjs --atualizar-copia` para atualizar a versão de consulta.

Para atualizar os sprites e poses da ficha do Mago a partir do jogo em `../dungeon4fun`, rode `node atualizar-mago.cjs` e gere novamente a cópia de consulta.
