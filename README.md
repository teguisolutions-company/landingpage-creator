# landingpage-creator

Um criador de landing pages para o [Claude Code](https://claude.com/claude-code). Você conta o que é o produto; ele **sugere layouts e estilos para você comparar**, escreve os textos e constrói a página.

## Como funciona

1. **Briefing** curto, com opções prontas.
2. **Três propostas** que você vê no navegador e pode misturar.
3. **Mapa e textos** da página, ajustados com você.
4. **Construção**, com animações e mockups.
5. **Revisão** em celular e computador.

## O que ele traz

- 8 estilos visuais (cores, fontes, forma e movimento) e 6 layouts de topo, para combinar ou usar como ponto de partida.
- Seções sugeridas por objetivo: criar conta, lista de espera, venda, serviço, negócio local, evento, app, portfólio.
- Guia de textos e lista de revisão, com conferência de contraste.
- **Rolagem vertical por padrão**, horizontal se você pedir.
- Animações de entrada e de rolagem, transições, efeitos de mouse, cartões que empilham, tela presa que troca de estado.
- Mockups de celular, notebook e objetos desenhados em HTML/CSS.
- CSS e JavaScript sem dependências. Funciona sem JavaScript e respeita "reduzir movimento".

## Instalar

No Claude Code:

```
/plugin marketplace add teguisolutions-company/landingpage-creator
/plugin install landingpage-creator@landingpage-creator
```

Ou copie a pasta, sem plugin:

```bash
git clone https://github.com/teguisolutions-company/landingpage-creator.git
mkdir -p ~/.claude/skills
cp -R landingpage-creator/skills/landingpage-creator ~/.claude/skills/
```

## Usar

Peça do seu jeito. Por exemplo:

> Quero uma landing page para o meu app de agendamento para salões de beleza. Me sugira três caminhos.

> Crie uma página de lista de espera para o meu curso. Não sei que visual quero, decida e me mostre.

> Revise a landing deste projeto e proponha melhorias antes de mudar.

O Claude carrega a skill quando o pedido combina. Para chamar direto: `/landingpage-creator:landingpage-creator` (instalada como plugin) ou `/landingpage-creator` (pasta copiada).

## Economia de tokens

A skill foi desenhada para gastar pouco: copia o código em vez de reescrever, lê cada guia só quando precisa e mostra as propostas escrevendo um único arquivo pequeno. Do seu lado, um pedido completo evita rodadas de correção:

```
Produto:
Público:
Ação:
Marca:
Clima:
Evitar:
Conteúdo pronto:
Rolagem:
```

## Ver antes de usar

Baixe o repositório e abra no navegador:

| Arquivo em `skills/landingpage-creator/exemplos/` | Mostra |
|---|---|
| `estudio.html` | troque estilo e layout e compare |
| `vitrine.html` | efeitos soltos e mockups |
| `vertical.html` | cartões que empilham e tela presa |
| `horizontal.html` | rolagem horizontal (janela grande, com mouse) |

São demonstrações simples de propósito, não modelos para copiar. O estúdio carrega fontes do Google Fonts.

## O que tem dentro

```
skills/landingpage-creator/
  SKILL.md        fluxo de criação, regras e armadilhas
  references/     briefing, pedido, estilos, layouts, seções, textos, estrutura, movimento, mockups, classes, revisão
  assets/         temas.css, motion.css, motion.js, devices.css
  scripts/        contraste.py
  exemplos/       páginas de demonstração
```

## Limites

Testado no Chrome, em tamanhos de computador e celular. Safari, Firefox e uso dentro de React ainda não foram conferidos.

## Contribuir

Ideias, correções e efeitos novos são bem-vindos. Abra uma *pull request*: ela só entra depois de revisada e aprovada pela Tegui Solutions. Veja o [guia de contribuição](CONTRIBUTING.md).

## Créditos

Criado por [Tegui Solutions](https://github.com/teguisolutions-company), com Ezequiel Guimarães, a partir do trabalho feito na landing page de um produto próprio. Construído com o Claude Code.

## Licença

[MIT](LICENSE). Pode usar, modificar e distribuir, inclusive comercialmente, mantendo o aviso de direitos autorais.
