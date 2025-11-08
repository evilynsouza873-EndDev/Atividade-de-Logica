let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));
let nota3 = parseFloat(prompt("Digite a terceira nota:"));


let media = (nota1 + nota2 + nota3) / 3;

// Mostra a média e a situação do aluno
if (media >= 7) {
    alert("Média:" + media + "Situação: Aprovado!");
} else if (media >= 5) {
    alert("Média:" + media + "Situação: Recuperação!");
} else {
    alert("Média:" + media  + "Situação: Reprovado!");
}