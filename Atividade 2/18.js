let anoNascimento = parseInt(prompt("Digite o ano do seu nascimento:"));
let anoAtual = new Date().getFullYear();
let idade = anoAtual - anoNascimento;

if (idade <= 12) {
    alert ("Criança");
  } 
  else if (idade >= 13 && idade <= 17) {
    alert("Adolescente");
  } 
  else if (idade >= 18 && idade <= 64) {
     alert("Adulto");
  } else { 
    alert("Idoso");
  }