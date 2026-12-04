# Revisão final

Olhe capturas em 390x844, 1280x720 e 1440x900. Código que parece certo ainda pode cortar texto.

**Entende-se em cinco segundos?** O que é, para quem, o que fazer.

**Visual**
- Nada cortado, sobreposto ou com rolagem lateral.
- Um só destaque por tela; a ação principal é o elemento mais evidente.
- Espaçamentos de uma mesma escala; poucos tamanhos de letra.
- Contraste: `python3 scripts/contraste.py assets/temas.css` (ou o arquivo de tema do projeto).

**Movimento**
- Sem JavaScript, tudo aparece. Com "reduzir movimento", tudo parado.
- Nenhum `@keyframes` repetido.

**Uso**
- Teclado percorre tudo, com foco visível. Alvos de toque de 44px.
- Formulário diz o que aconteceu depois de enviar, e para onde os dados vão. Sem destino real, avise: não deixe fingindo que funciona.

**Encontrar e compartilhar**
- `title`, `meta description`, um único `h1`, `lang`, imagem de compartilhamento, ícone.

**Peso**
- Só as fontes e pesos usados; imagens do tamanho certo; sem biblioteca para o que o CSS faz.
