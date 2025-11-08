let num1=parseInt(prompt("Digite um número"));
let num2=parseInt(prompt("Digite o segundo numero"));
let operacao= prompt("Digite uma operação(+,-,*,/)")
let resultado;

switch(operacao){
case "+":
    alert(resultado = num1 + num2);
    break;
  
    case "-":
    alert(resultado = num1 - num2);
    break;
  
    case "*":
    alert(resultado = num1 * num2);
    break;
  
    case "/":
alert(resultado = num1 / num2);
    break;
  
    default:
    resultado = "Operação inválida!";
}