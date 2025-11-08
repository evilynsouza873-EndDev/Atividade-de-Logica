let idade= parseInt();
entrada= prompt("Me Diga sua idade");
idade= parseInt(entrada);


if (entrada >= 18) {
  alert("Você é maior de idade.");
} else if (entrada > 0) {
  alert("Você é menor de idade.");
} else {
  alert("Idade inválida. Digite um número positivo.");
}
