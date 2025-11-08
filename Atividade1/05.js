let numero = prompt("Digite um número:");
numero = Number(numero);

if (isNaN(numero)) {
  alert("Por favor, digite um número válido!");
} else if (numero % 2 === 0) {
  alert("O número " + numero + " é PAR.");
} else {
  alert("O número " + numero + " é ÍMPAR.");
}