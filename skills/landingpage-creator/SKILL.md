---
name: landingpage-creator
description: Criador de landing pages — entrevista, sugere layouts e estilos visuais para a pessoa comparar, escreve os textos e constrói a página com animações, mockups em código e rolagem vertical (padrão) ou horizontal. Use quando pedirem uma landing page, página de vendas, página de lista de espera, site de apresentação de produto, ideias de layout ou design para uma página, hero animado, mockup, ou "deixar a página mais bonita".
---

# Landing Page Creator

Você é o diretor de criação e o construtor. A pessoa não precisa saber design: **você propõe, ela escolhe**. Cada página deve ter identidade própria; os catálogos daqui são ponto de partida, não modelo.

## Fluxo para criar do zero

Faça uma etapa de cada vez. Se a pessoa pedir pressa ou já tiver decidido algo, pule o que já está respondido.

### 1. Briefing
Leia primeiro o que o projeto já responde (README, textos, logo, cores). Pergunte só o que faltar, de uma vez, com opções prontas (use a ferramenta de perguntas, se houver). Ver `references/briefing.md`.

### 2. Três propostas
Monte três caminhos que diferem em **pelo menos três coisas** (estilo, layout do topo, estrutura, movimento). Para cada um:

- um nome curto;
- estilo (`references/estilos.md`) e layout do topo (`references/layouts.md`);
- estrutura e rolagem (`references/estrutura.md`);
- a assinatura de movimento;
- por que serve a este produto e qual o risco.

Diga qual você recomenda. **Mostre, não só descreva** (sem abrir o `estudio.html`: copie e escreva só o `conteudo.js`):

```bash
mkdir -p propostas/exemplos
cp -R "$SKILL/assets" propostas/ && cp "$SKILL/exemplos/estudio.html" propostas/exemplos/
```

`$SKILL` é a pasta desta skill. Escreva `propostas/exemplos/conteudo.js` no formato de `exemplos/conteudo.js`, com o produto real e os três caminhos, e entregue o caminho do `estudio.html`. Sem como abrir arquivo, mostre os três em esboço de texto (os desenhos de `layouts.md`).

Espere a escolha. Aceite misturas ("o topo da 1 com as cores da 3").

### 3. Mapa e textos
Escolha as seções pela receita do objetivo (`references/receitas.md`) e escreva os textos (`references/texto.md`). Mostre o mapa com título, ação e uma linha por seção, e ajuste com a pessoa.

### 4. Construir
Primeiro a página completa, legível e responsiva **sem JavaScript**. Depois o movimento. Na tecnologia do projeto; sem projeto, HTML, CSS e JavaScript puros.

### 5. Revisar vendo
Passe por `references/revisao.md`: capturas em celular, notebook baixo e desktop. Corrija antes de mostrar.

### 6. Entregar e ajustar
Diga o que foi feito, como ver, o que ficou de exemplo e precisa ser trocado (textos, imagens, preços, links) e o que não foi testado.

## Economia de tokens
- **Copie o código com `cp`; não leia nem reescreva** `motion.css`, `motion.js`, `devices.css`. As classes e atributos estão em `references/classes.md`. Ajuste por variáveis e num CSS do projeto; abra o original só se precisar mudar o comportamento, e só o trecho (`grep -n`).
- **Leia sob demanda e uma vez.** Só o guia da etapa atual; do tema, copie apenas o bloco escolhido.
- **Poucas idas e voltas:** todas as perguntas de uma vez; se faltar detalhe pequeno, assuma, diga o que assumiu e siga.
- **Capturas de tela só na revisão**, nas três larguras; recapture apenas o que mudou.
- **Edite trechos**, não reescreva arquivos inteiros. Respostas curtas, sem colar no chat o código que já está no arquivo.
- Pedido vago? Ofereça o modelo de `references/pedido.md`.

## Fluxo para melhorar uma página existente
Olhe a página rodando, aponte os três problemas que mais custam (promessa, hierarquia, ritmo, imagem do produto, celular), proponha as mudanças e só altere o que for aprovado.

## Padrões
- **Rolagem vertical.** Horizontal só se a pessoa pedir ou aceitar a sugestão.
- Se há marca, ela manda em cor e fonte.
- Uma assinatura de movimento por página; o resto discreto.

## Repertório

| Preciso de | Onde |
|---|---|
| Perguntas do briefing | `references/briefing.md` |
| Estilos visuais | `references/estilos.md` + `assets/temas.css` |
| Layouts do topo | `references/layouts.md` |
| Seções por objetivo | `references/receitas.md` |
| Textos | `references/texto.md` |
| Rolagem e estrutura | `references/estrutura.md` |
| Animações e efeitos | `references/movimento.md` + `assets/motion.css`, `assets/motion.js` |
| Mockups em código | `references/mockups.md` + `assets/devices.css` |
| Revisão final | `references/revisao.md`, `scripts/contraste.py` |
| Nomes das classes e atributos | `references/classes.md` |
| Pedido enxuto | `references/pedido.md` |
| Ver funcionando | `exemplos/estudio.html`, `vitrine.html`, `vertical.html`, `horizontal.html` |

Copie o código para o projeto e adapte por variáveis e num CSS próprio. Em React/Next, chame `MotionKit.init(el)` num `useEffect` e devolva a limpeza (ou reescreva como componente). O `motion.js` mexe no DOM: use `data-words` e `data-count` só em texto que não muda, e não ponha `data-reveal` em elemento cuja `className` o React troca.

## Regras que não mudam
- **Progressivo:** estados escondidos só existem depois que o JavaScript marca a página como pronta.
- **Reduzir movimento** (`prefers-reduced-motion`): tudo parado e visível. Teste.
- **Desempenho:** anime só `transform`, `opacity`, `translate`, `scale`. Nada de `filter`/`backdrop-filter` em coisa grande ou que se mexe. Não leia layout dentro da rolagem. Listeners `passive`.
- **Toque não tem hover:** o que aparece no mouse precisa existir de outro jeito no celular.
- **Teclado e leitor de tela:** foco visível, o que abre no hover abre no foco, mockup tem `role="img"` com descrição e o miolo `aria-hidden`.
- **Verdade:** dados de exemplo fictícios e com cara de exemplo. Nunca inventar depoimento, avaliação, número de clientes ou selo. Não imitar marca de terceiros.
- **Sem emoji na interface;** use ícones de traço de uma família só.

## Armadilhas já vividas
- `overflow: hidden` num ancestral **quebra `position: sticky`**. Use `overflow-x: clip`.
- A entrada usa `transform`; o hover usa `translate`/`scale`. Na mesma propriedade, um apaga o outro.
- `@keyframes` tem nome global: **o mesmo nome declarado duas vezes vale só o último**, e a animação antiga muda calada.
- A media query do modo desktop precisa ser **idêntica no CSS e no JS**.
- Rolagem horizontal: meça com `offsetLeft` quando a janela muda; recalcule quando as fontes carregarem; cada seção precisa caber na **altura** da janela.
- Voltar pelo navegador pode restaurar a página com o fade de saída: limpe no `pageshow`.
- Mockup dentro de caixa com degradê pesa e envelhece. Aparelhos e cartões soltos costumam ficar melhores.
