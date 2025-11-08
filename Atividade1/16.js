let preco = parseFloat(prompt("Digite o preço do produto:"));
let desconto = preco * 0.10;
let precoComDesconto = preco - desconto;

if(preco)
alert(
  "Preço original: R$ " + preco +
  "Desconto (10%): R$ " + desconto +
  "Preço com desconto: R$ " + precoComDesconto)
  