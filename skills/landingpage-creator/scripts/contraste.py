#!/usr/bin/env python3
"""Confere o contraste (WCAG) dos temas de um CSS. Uso: python3 contraste.py temas.css"""
import re, sys

PARES = [("--t-ink", "--t-bg", 4.5), ("--t-muted", "--t-bg", 4.5), ("--t-ink", "--t-surface", 4.5),
         ("--t-muted", "--t-surface", 4.5), ("--t-on-accent", "--t-accent", 4.5), ("--t-accent", "--t-bg", 3.0)]

def luz(hexa):
    h = hexa.lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    canais = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in canais]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def razao(a, b):
    x, y = sorted((luz(a), luz(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)

def main(caminho):
    css = open(caminho, encoding="utf-8").read()
    falhas = temas = 0
    for nome, corpo in re.findall(r'\[data-tema="([^"]+)"\]\s*\{([^}]*)\}', css):
        cores = dict(re.findall(r'(--t-[a-z-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b', corpo))
        if not cores: continue
        temas += 1
        for frente, fundo, minimo in PARES:
            if frente in cores and fundo in cores:
                r = razao(cores[frente], cores[fundo])
                if r < minimo:
                    falhas += 1
                    print(f"  {nome}: {frente} sobre {fundo} = {r:.2f} (mínimo {minimo})")
    print(f"{temas} temas conferidos, {falhas} problemas")
    return 1 if falhas or not temas else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1]) if len(sys.argv) > 1 else print(__doc__) or 2)
