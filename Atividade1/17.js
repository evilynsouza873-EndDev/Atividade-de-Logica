let numero = parseInt(prompt("Digite um número:"));

if (numero % 3 === 0 && numero % 5 === 0) {
    alert("O número " + numero + " é divisível por 3 e por 5 ao mesmo tempo.");
} else {
    alert("O número " + numero + " NÃO é divisível por 3 e por 5 ao mesmo tempo.");
}
