# Cavaleiro

Segundo protagonista jogável do Dungeon for Fun, parceiro de elenco do [Mago](personagem.md).

## Identidade e papel no mundo

- **Personalidade:** discreto, sério e sombrio, formando contraste direto de atitude com a leveza do Mago (referências: Sasuke/Naruto e Zoro/Luffy).
- **Desbloqueio planejado:** atualmente liberado de forma provisória no menu offline; no fluxo definitivo, será desbloqueado por meta em **Conquistas** e adquirido com ecos. Veja [Progressão](progressao.md#personagens-e-conquistas).
- **Em aberto:** definir sua origem e como conhece o Mago na [História](historia.md).

## Conceito visual aprovado

![Conceito final aprovado do Cavaleiro](../imagens/personagens/cavaleiro/conceito-final.png)

- **Silhueta:** corpo esguio e vertical, pernas longas, elmo facetado com crista alta e visor em fenda estreita, ombreiras assimétricas (uma apontada para cima, outra para fora) e *greatsword* longa em diagonal.
- **Acabamento:** aço azulado escuro com planos de reflexo bem separados, tecido vermelho-tijolo na gola, cintura e empunhadura, e guarda curva em latão envelhecido.
- **Escala na dupla:** pés na mesma linha de chão do Mago, com a crista do elmo alinhada ao topo do chapéu. [Comparar dupla final](../imagens/personagens/dupla/mago-e-cavaleiro-final.jpg) · [Referência 032](fichas.md#ficha-032) · [Referência 130](fichas.md#ficha-130) · [Referência 157](fichas.md#ficha-157)

## Stylesheet e paleta

[[stylesheet cavaleiro Em reconstrução (Versão A conceitual gerada com ajustes pendentes na lâmina/pernas; Versão B em pixel art 1× no Aseprite pendente) · Turnaround em 4 ângulos (frente, costas, perfil esquerdo e perfil direito), greatsword, elmo, ombreiras assimétricas e paleta oficial]]

**Direção definida — Releitura crítica e travamento de assimetrias:**

- **Preservar:** proporção esguia e vertical, elmo fechado facetado com visor em "T" estreito e crista curva para trás, peitoral em diamante, lenço vermelho-tijolo, guarda curva em latão envelhecido com ricasso alado e alinhamento de pés na mesma linha de chão do [Mago](personagem.md).
- **Assimetrias travadas nos 4 ângulos:** **ombreira direita anatômica** com esporão vertical para cima; **ombreira esquerda anatômica** em placa horizontal para fora; **pano rasgado vermelho e fivela quadrada dourada** presos **exclusivamente no quadril direito anatômico** (visíveis na frente, costas e perfil direito; ausentes no perfil esquerdo).
- **Volumetria, pernas no escuro e encaixe da *greatsword*:** corrigir no próximo passe de animação a perda de volume dorsal e o achatamento dos perfis presentes em `cavaleiro.aseprite`, preservando profundidade de peito/costas, plano de luz nas coxas e grevas contra pisos noturnos e empunhadura de duas mãos à frente do quadril sem atravessar as pernas.

| Função no sprite | Paleta do conceito final |
| :--- | :--- |
| Aço escuro (sombra → base) | `#1B202C`, `#2B3444`, `#3E4B5E`, `#54647B` |
| Reflexos frios do metal | `#73859E`, `#98AABF`, `#C3D1DF` |
| Gola, faixa da cintura e empunhadura | `#661D1D`, `#912927`, `#B83833` |
| Guarda da espada (latão envelhecido) | `#7A5621`, `#A87B32`, `#D2A34C` |

## Combate e ataque básico

- **No código local (offline):** selecionável no menu **Characters** (`player.characterId`), com ataque básico próprio em **Espaço** (um toque por golpe; segurar não repete).
- **Greatsword 360°:** evento `attack.events.strike` no tick **4**; acerta simultaneamente todos os inimigos dentro do raio ao redor do Cavaleiro e usa os 18 ticks seguintes para completar o giro e recuperar a guarda.
- **Valores da run inicial:** dano **1,5**, raio **20**, recarga nominal **100** ticks. Cartas corpo a corpo (*Long Needle*, *Sharpened Needle*, [*Needle Guard*](jogabilidade.md#mecanica-de-parry-needle-guard), *Twin Strike*) e *Dexterity*/*Last Stand* aplicam-se ao básico no offline.
- **Reação a dano:** animação de recuo da guarda sem deslocar fisicamente o personagem.

## Spritesheet e animações

O visor ao lado reproduz o sprite completo nas quatro direções.

- **Atlas no jogo:** `cavaleiro.json` (`152` quadros, `16` tags, célula `320 × 240 px`, folha `2560 × 4560 px`, pivô `(160, 195)`, desenhado em `64 × 48` unidades no jogo).
- **Ações:** `idle` (6 quadros), `walk` (12 quadros), `attack` (14 quadros) e `hurt` (6 quadros) nas quatro direções.

| Ação | Prévia nas 4 direções |
| :--- | :--- |
| Repouso | [Repouso nas quatro direções](../imagens/personagens/cavaleiro/repouso-quatro-direcoes.gif) |
| Caminhada | [Caminhada nas quatro direções](../imagens/personagens/cavaleiro/caminhada-quatro-direcoes.gif) |
| Ataque (giro 360°) | [Ataque nas quatro direções](../imagens/personagens/cavaleiro/ataque-quatro-direcoes.gif) |
| Reação ao dano | [Dano nas quatro direções](../imagens/personagens/cavaleiro/dano-quatro-direcoes.gif) |

[Fonte Aseprite](../imagens/personagens/cavaleiro/cavaleiro.aseprite) · [Spritesheet PNG](../imagens/personagens/cavaleiro/cavaleiro.png) · [Manifesto JSON](../imagens/personagens/cavaleiro/cavaleiro.json) · [Recorte base](../imagens/personagens/cavaleiro/base-recortada.png)

## Em aberto

- Reconstruir ou revisar as vistas de costas e perfis de `cavaleiro.aseprite` a partir do Stylesheet aprovado (volume dorsal, perfis consistentes e separação no escuro).
- Refinar leitura do giro e do rastro de espada em ondas com muitos inimigos.
- Definir regra definitiva de desbloqueio em **Conquistas** e integração no modo online.
