# Estilos visuais

Oito pontos de partida. As cores e fontes estão em `assets/temas.css` (`data-tema="nome"`). Com marca definida, use o estilo pelo **caráter** (forma, tipografia, movimento) e troque as cores pelas da marca; depois rode `scripts/contraste.py`.

| Estilo | Caráter | Fontes (Google Fonts) | Forma | Assinatura de movimento | Combina com | Evite em |
|---|---|---|---|---|---|---|
| `calmo` | claro frio, verde-azulado, muito respiro | Plus Jakarta Sans | cantos macios, sombras leves | cartões que sobem em escada | saúde, finanças, bem-estar, serviços | festas, moda ousada |
| `editorial` | papel creme, tinta, vermelho-tijolo | Fraunces + Source Sans 3 | retos, filetes finos, colunas | frase que se acende | conteúdo, consultoria, marcas autorais | produto muito técnico |
| `tecnico` | escuro azulado, ciano, mono nos detalhes | Space Grotesk + IBM Plex Mono | cantos pequenos, grade visível | números que contam, linha que se desenha | ferramentas para devs, dados, infraestrutura | público leigo e acolhimento |
| `energia` | fundo tangerina, preto, caixa alta | Archivo Black + Archivo | blocos cheios, sem sombra | palavras que sobem da máscara | eventos, esporte, lançamentos | leitura longa, assuntos sérios |
| `artesanal` | papel bege, verde-musgo, textura calma | DM Serif Display + Karla | cantos suaves, bordas finas | revelação lenta, sem quique | comida, café, artesanato, turismo | software corporativo |
| `luxo` | preto quente, dourado, espaço sobrando | Cormorant Garamond + Work Sans | retos, linhas de 1px | topo que se afasta, tempos longos | joias, imóveis, hotelaria, alto valor | promoção e urgência |
| `divertido` | lilás claro, roxo, formas gordas | Bricolage Grotesque + Nunito | muito redondo, sombra dura | quique, selos que saltam | consumo, educação, comunidade | jurídico, financeiro sóbrio |
| `brutal` | branco, preto, amarelo | Syne + JetBrains Mono | bordas grossas, zero raio | inundação de cor no hover | agências, portfólios, cultura | público que precisa de calma |

## Para não sair tudo igual
- Não repita o último estilo usado sem motivo.
- Misture: tipografia de um, cor de outro, forma de um terceiro.
- Invente um nono estilo quando o produto pedir: parta de um objeto ou lugar do universo dele (a nota fiscal, o quadro-negro, a embalagem, o mapa) e tire dali cor, fonte e forma.
- Eixos para variar: fundo claro, escuro ou cor chapada · serifa, sans ou mono · redondo ou reto · denso ou arejado · foto, aparelho, objeto, diagrama ou só tipografia.

## Experimentar além do repertório
O repertório é piso. Vale criar efeito novo com `--p`, timelines de rolagem do CSS (com alternativa), View Transitions, SVG ou canvas leve, mantendo as regras. Biblioteca externa só se o ganho justificar o peso, e avisando.
