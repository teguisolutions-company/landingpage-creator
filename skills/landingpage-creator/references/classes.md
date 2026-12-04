# Classes e atributos (cola rápida)

Use isto em vez de abrir os arquivos de `assets/`. Variáveis: `--mk-accent`, `--mk-surface`, `--mk-line`, `--mk-ease`, `--mk-spring`.

## Ligar (motion.js)
`<script src="motion.js"></script>` e `const parar = MotionKit.init(document.body)`.

| Atributo | Faz |
|---|---|
| `data-words` / `data-words="plain"` | palavras que sobem / numeradas para `.mk-scrub` |
| `data-reveal="up\|left\|zoom\|pop"` + `--d` | entra ao aparecer, com atraso |
| `data-progress` | recebe `--p` (0 a 1) com a rolagem |
| `data-hero` | recebe `--hp` ao sair do topo |
| `data-count`, `data-prefix`, `data-suffix`, `data-decimals`, `data-delay`, `data-locale` | número que conta |
| `data-spy="#a,#b"` | `--i`, `data-active` e `.on` no link da seção atual |
| `data-leave` (em link) | apaga a página antes de navegar |
| `data-horizontal="media query"` | liga a rolagem horizontal |
| `data-parallax="0.1"` | anda mais devagar (só no horizontal) |

## motion.css
| Classe | Faz |
|---|---|
| `.mk-in` + `--ld` | texto do topo em sequência |
| `.mk-perspective` > `.mk-pop3d` + `--pd` | entrada 3D e flutuação |
| `.mk-float`, `.mk-grow-x`, `.mk-ring`, `.mk-glow`, `.mk-breathe` | flutuar, barra que cresce, anel no botão, luz |
| `.mk-progress` | barra de progresso no alto |
| `.mk-scrub` | frase que acende (com `data-progress`) |
| `.mk-rise` + `--i` | cartões em escada (pai com `data-progress`) |
| `.mk-draw-line` | linha que se desenha |
| `.mk-recede`, `.mk-tilt-away` | topo que se afasta (`data-hero`) |
| `.mk-check` | check que se desenha (com `data-reveal`) |
| `details.mk-acc` | perguntas que abrem suave |
| `.mk-switch[data-on]` > `i` + 2 `button`; `.mk-flip` | seletor deslizante; valor que vira |
| `.mk-lift`, `.mk-flood` (`--x`, `--y`), `.mk-swap` > 2 `div` | efeitos de mouse |
| `.mk-stack` > filhos com `--i` (`--top`, `--step`) | cartões que empilham |
| `.mk-split` > `.mk-split-visual[data-spy]` + texto | tela presa que troca de estado |
| `main[data-horizontal]` > `.mk-stick` > `.mk-track` > `.mk-panel` | rolagem horizontal |

## devices.css
`.mk-stage` (`--ratio`, `--max`) > `.mk-stage-in` · `.mk-phone` > `.mk-screen` > `.mk-ui` > `.mk-status` (`.mk-island`, `.mk-batt` > `i`) + `.mk-body` · `.mk-laptop` > `.mk-lid` > `.mk-screen`; `.mk-base` > `i` · `.mk-card` (solto) · `.mk-window` > `.mk-window-bar` > `i` · `.mk-paper`, `.mk-barcode`, `.mk-scan` · `ol.mk-timeline` · `.mk-mask-logo` (`--src`)
