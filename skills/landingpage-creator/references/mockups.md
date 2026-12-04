# Mockups desenhados em código

Em vez de print de tela: HTML/CSS que imita o produto. Fica nítido em qualquer tamanho, acompanha o tema, não carrega imagem, não vaza dado real e pode se mexer.

## O palco

```html
<div class="mk-stage" style="--ratio: 560 / 560; --max: 580px" role="img" aria-label="O app no celular mostrando a agenda do mês">
  <div class="mk-stage-in" aria-hidden="true">
    <div class="mk-phone mk-float">…</div>
    <div class="mk-card mk-float" style="right:0; top:2%; animation-delay:-2.5s">…</div>
  </div>
</div>
```

- Posições em `%`, letras e raios em `cqw` (relativo ao palco ou à tela do aparelho). A composição escala inteira.
- No desktop, limite também pela altura: `width: min(580px, 78vh, 47vw)`.
- Cada tela interna é outro `container`, então a UI dentro do celular tem a própria escala.
- Dentro do mockup, use `em`: um `font-size` no contêiner regula tudo.

## Composições que funcionam

1. **Aparelho + dois cartões soltos** respondendo duas perguntas do usuário ("quando?" e "quanto?").
2. **Notebook + celular** sobreposto no canto: "funciona nos dois". Deixe folga no layout interno do notebook onde o celular passa por cima.
3. **Antes → depois:** objeto do mundo real (cupom, papel, foto) com faixa de leitura animada, e ao lado o resultado estruturado.
4. **Colaboração:** um painel de pessoas e papéis + um painel de histórico em linha do tempo, desencontrados.
5. **Janela de navegador** com um painel destacado "saltando" para fora.

Para outro produto, invente a partir da pergunta: *qual é o momento em que a pessoa entende o valor?* Desenhe só esse momento.

## Capricho

- **Fidelidade:** se o produto existe, copie componentes, ícones e textos reais dele (lendo o código, não chutando).
- **Dados coerentes:** os mesmos números em todos os mockups e exemplos, com as somas batendo. Anote num comentário a conta (ex.: 3.000 − 1.750 = 1.250).
- **Calendário:** confira o dia da semana em que o mês começa.
- **Fictício e com cara de fictício:** "Mercado Exemplo", "Cupom de demonstração".
- **Relevo:** aro em degradê no aparelho, duas sombras (uma longa, uma curta), cartões em camadas com `z-index`.
- **Vida:** flutuação lenta e desencontrada; no máximo uma animação "de função" por composição (a leitura do cupom, por exemplo).
- **Sem caixa de fundo** atrás da composição, a menos que a direção visual peça.
- **Textos que não quebram:** `white-space: nowrap` + `text-overflow: ellipsis` nas linhas.
- **Conferir por captura** em três larguras: o que se sobrepõe e o que foi cortado só aparece olhando.

## Logo de uma cor que segue o tema

`.mk-mask-logo` usa o SVG como máscara e pinta com `currentColor`. Para assinatura "um produto da X": defina uma medida base (altura do símbolo) e derive dela traço, respiros e tamanho do texto, em vez de ajustar no olho.
