# Movimento

## Linguagem

Duas curvas para a página inteira dão unidade:

- `cubic-bezier(.2,.8,.2,1)`: saída suave (entradas, deslocamentos).
- `cubic-bezier(.3,1.35,.5,1)`: com quique (botões, selos, marcador do menu, valor que troca).

Para outra personalidade, mude as curvas: sóbrio = `cubic-bezier(.25,.1,.25,1)` e deslocamentos curtos; brincalhão = mais quique e rotação; editorial = revelações por máscara, lentas, quase sem quique.

Tempos de referência: toque e hover 0,2–0,45 s; entrada 0,8–1 s; contador 1,6 s; ambiente (flutuar, respirar) 7–8 s. Cascata: 80–150 ms entre irmãos.

## 1. Topo (roda sozinho, CSS)

| Efeito | Como | Quando usar |
|---|---|---|
| Palavras subindo | cada palavra num `span` com `overflow: hidden`; o filho sai de `translateY(118%)`, atraso `i * 80ms` | título principal, uma vez |
| Textos em sequência | `.mk-in` com `--ld` 100, 650, 800, 950 ms | selo, apoio, botões, nota |
| Peça em 3D | pai com `perspective`; entra de `rotateX(24deg) scale(.9)`, depois flutua | cartão ou mockup do topo |
| Barras que crescem | `scaleX(0)` com `transform-origin: left`, em cascata | gráficos de exemplo |
| Contador | `data-count` do zero ao valor, `1-(1-t)^4` | o número que resume o ganho |
| Anel no botão | `::after` com borda que escala e some, a cada 2,8 s | só no botão principal |
| Destaque em degradê | `background-clip: text` em uma ou duas palavras | a palavra que carrega a promessa |

Dica: dessincronize flutuações vizinhas (`animation-delay` diferente, uma em `reverse`) para não parecer mecânico.

## 2. Ao aparecer na tela

`IntersectionObserver` adiciona `.in` uma vez (`unobserve` depois). Variações por papel: `up` (blocos), `left` (itens de lista), `zoom` (mockups), `pop` (selos, com quique). Atraso por `--d`; em grade, use `i % colunas` para a cascata reiniciar a cada linha.

## 3. Preso à rolagem

O JS só calcula `--p` (0 a 1); o CSS decide o que fazer. Isso deixa inventar efeitos novos sem tocar no JS.

- **Frase que se acende:** `opacity: clamp(.16, calc(var(--p) * (var(--n) + 3) - var(--i)), 1)`.
- **Cartões em escada:** `--q: clamp(0, calc(var(--p) * 2.6 - var(--i) * .3), 1)`; use em `opacity` e `translate`.
- **Linha dos passos:** `scaleX(clamp(0, calc(var(--p) * 1.7 - .25), 1))`.
- **Topo que se afasta:** `--hp` inclina (`rotateX`), sobe e apaga o mockup; o texto sobe um pouco menos (parallax).

Ideias com o mesmo `--p`: máscara que revela uma imagem (`clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0)`), rotação de um objeto, troca de cor de fundo com `color-mix`, SVG que se desenha (`stroke-dashoffset`), pilha de cartões que se abre.

## 4. Detalhes que passam capricho

- Check desenhado: `stroke-dasharray` + `stroke-dashoffset` até 0 quando o item entra.
- Ícone que "empurra" (`mk-nudge`) onde há algo para passar o mouse.
- FAQ com `<details name="faq">` (só um aberto) e `interpolate-size` para animar a altura sem JS.
- Mensal/Anual: marcador desliza; o preço é recriado (`key`) para virar; a economia aparece com `aria-live`.
- Plano recomendado: borda com brilho pulsando por `opacity` num pseudo-elemento (barato), não animando `box-shadow`.
- Botão que leva a outra tela: ícone vira spinner, página apaga (280 ms), depois navega. Sem isso o clique parece não fazer nada. Respeite Ctrl/Cmd+clique.

## 5. Hover

- **Inundação:** o círculo atrás do ícone escala 22–40x e vira o fundo do cartão; o texto troca para uma cor legível sobre ele.
- **Frente/exemplo:** as duas camadas na mesma célula de grade; a frente sobe e apaga, o exemplo entra por baixo com itens em cascata e barras crescendo. Ótimo para "o que é" → "como fica".
- **O que o plano não inclui:** riscado, que no hover vira o convite para o plano acima.
- **Levantar:** `translate: 0 -6px` e borda na cor do cartão.

Cor por cartão: defina `--kf` em cada um e use `var(--kf)` em selo, borda e barra. Um CSS, várias cores.
