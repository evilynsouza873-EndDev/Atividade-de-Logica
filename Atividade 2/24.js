let fruta = prompt("Digite o nome da fruta:");


switch (fruta) {
  case "maçã":
    alert("A maçã custa R$ 2,50 o kg.");
    break;
  case "banana":
    alert("A banana custa R$ 3,00 o kg.");
    break;
  case "laranja":
    alert("A laranja custa R$ 2,00 o kg.");
    break;
  case "uva":
    alert("A uva custa R$ 4,50 o kg.");
    break;
  default:
    alert("Desculpe, não temos o preço dessa fruta.");
}