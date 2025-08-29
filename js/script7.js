let r = parseInt(prompt("Digite o valor de R (0 a 255):"));
let g = parseInt(prompt("Digite o valor de G (0 a 255):"));
let b = parseInt(prompt("Digite o valor de B (0 a 255):"));

document.getElementById("disciplina").style.color = 
    "rgb(" + r + "," + g + "," + b + ")";
