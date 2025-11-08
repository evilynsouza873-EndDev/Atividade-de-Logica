const nome = prompt("Qual é o seu nome?");
const hora = new Date().getHours();

let saudacao;

if (hora >= 0 && hora <= 11) {
  saudacao = "Bom dia";
} else if (hora >= 12 && hora <= 17) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

alert(`${saudacao} ${nome}!`);
