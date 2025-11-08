let opcao;

opcao = Number(prompt(" MENU " + " 1 - Somar dois números" +   " 2 - Descobrir se um número é par ou ímpar " +
           " 3 - Calcular média de três notas " +
           " 4 - Sair"  + "Escolha uma opção:"));

    switch (opcao) {
        case 1:
            let n1 = Number(prompt("Digite o primeiro número:"));
            let n2 = Number(prompt("Digite o segundo número:"));
            alert('A soma é:'  + (n1 + n2));
            break;

        case 2:
            let num = Number(prompt("Digite um número:"));
            if (num % 2 === 0) {
                alert((num) +  " é par");
            } else {
                alert((num) +  " é ímpar");
            }
            break;

        case 3:
            let nota1 = parseFloat(prompt("Digite a primeira nota:"));
            let nota2 = parseFloat(prompt("Digite a segunda nota:"));
            let nota3 = parseFloat(prompt("Digite a terceira nota:"));
            let media = (nota1 + nota2 + nota3) / 3;
            alert(`A média é:  ${media}`);
            break;

        case 4:
            alert("Saindo do programa...");
            break;

        default:
            alert("Opção inválida! Tente novamente.");
    }