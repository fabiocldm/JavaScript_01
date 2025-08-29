let x = parseInt(prompt("Digite um número inteiro positivo maior que zero:"));
let nome = prompt("Digite seu nome completo:");
let resultado = "";

for (let i = 0; i < x; i++) {
    resultado += nome + "<br>";
}

document.getElementById("resultado").innerHTML = resultado;
