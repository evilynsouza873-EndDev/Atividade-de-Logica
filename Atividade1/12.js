let anoNascimento = parseInt(prompt("Digite o ano do seu nascimento:"));
let anoAtual = new Date().getFullYear();
let idade = anoAtual - anoNascimento;

if (idade >= 16) {
    alert("Você tem " + idade + " anos e PODE votar.");
} else {
    alert("Você tem " + idade + " anos e NÃO pode votar.");
}