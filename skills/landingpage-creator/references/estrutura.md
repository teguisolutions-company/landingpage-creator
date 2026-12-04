# Estrutura e navegação

## Rolagem vertical (o padrão)

Funciona em qualquer tela, aguenta muito texto e ninguém precisa aprender. Todo o repertório de movimento vale aqui. Para a página não virar uma pilha de blocos iguais, alterne ritmos (cheio e respiro, centro e lados) e use uma destas estruturas como protagonista:

**Cartões que empilham** (só CSS). Cada cartão gruda um pouco abaixo do anterior.

```html
<div class="mk-stack">
  <article style="--i:0">…</article>
  <article style="--i:1">…</article>
</div>
```

Os cartões precisam de fundo sólido e de caber na altura da janela. Ajuste com `--top` e `--step`.

**Tela presa que troca de estado.** O texto rola de um lado; o mockup fica parado do outro e muda conforme o trecho. Vem antes do texto no HTML (no celular fica no topo) e as camadas seguem a ordem dos ids.

```html
<div class="mk-split">
  <div class="mk-split-visual" data-spy="#a,#b,#c"><figure>A</figure><figure>B</figure><figure>C</figure></div>
  <div><section id="a">…</section><section id="b">…</section><section id="c">…</section></div>
</div>
```

Até 6 estados; dê a cada trecho pelo menos 60% da altura da janela.

**Outras:** grade assimétrica ("bento") com um cartão grande protagonista; editorial de uma coluna com tipografia grande; faixa horizontal só em um trecho (galeria).

## Rolagem horizontal (opcional: a página corre para o lado)

A pessoa rola normalmente para baixo; a tela fica presa e o conteúdo anda para o lado.

```
<main data-horizontal>          altura = largura do trilho − largura da janela + altura da janela
  <div class="mk-stick">        position: sticky; top: 0; height: 100dvh; overflow: hidden
    <div class="mk-track">      display: flex; width: max-content; transform: translate3d(-scrollY, 0, 0)
      <section class="mk-panel">…
```

Por que assim: barra de rolagem, teclado, trackpad e roda continuam funcionando, sem sequestrar o scroll.

Refinamentos que fazem diferença:
- **Inércia:** a cada quadro anda 12% da distância que falta.
- **Inclinação** (`skewX` até 4°) proporcional à velocidade; zero com "reduzir movimento".
- **Gesto lateral** do trackpad convertido em rolagem (e sem o "voltar página" do navegador).
- **Parallax** em luzes de fundo (`data-parallax="0.12"`, `0.07`, `0.04`).
- **Âncoras** do menu: `scrollTo({ top: offsetLeft da seção })`.
- Entradas chegam **pela direita**.

Use só em desktop com mouse e altura suficiente (`min-width: 1000px` e `min-height: 640px` e `pointer: fine`). No celular, a mesma marcação vira uma página vertical comum. Cada painel precisa caber na altura: tenha regras para `max-height: 780px` (menos respiro, letras menores). Sem JS, o trilho pode rolar sozinho com `overflow-x: auto`.

Quando **não** usar: muito texto, páginas que a pessoa precisa percorrer rápido ou comparar, conteúdo que cresce (blog, documentação).

## Menu flutuante

Pílula de vidro, sempre na tela, com um ícone por seção e um **marcador que desliza** até a seção atual (`--i` via `data-spy`, `transform: translateX(calc(var(--i) * (largura + vão)))`).

- Desktop: vertical na lateral, com botão que abre e mostra os nomes.
- Celular: horizontal no topo, só ícones e o botão principal.
- Entra depois do topo (atraso de 0,6–1 s), para não disputar atenção.
- `backdrop-filter` aqui é aceitável: é pequeno e não se mexe a cada quadro.
- `aria-current` na seção atual e `title`/`aria-label` nos ícones.

## Roteiro de seções (cardápio, não ordem obrigatória)

Topo com promessa e ação · problema ou "seu momento" · como o produto organiza isso · recursos · vitrines (mockup + texto, alternando os lados) · como funciona em passos · para quem é **e para quem não é** · preços · privacidade e segurança · perguntas · chamada final · rodapé.

"Para quem não é" e uma resposta honesta sobre o que o produto não faz aumentam a confiança.
