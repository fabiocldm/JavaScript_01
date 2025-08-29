let n1 = parseFloat(prompt("Digite a nota do 1º bimestre:"));
let n2 = parseFloat(prompt("Digite a nota do 2º bimestre:"));
let soma = n1 + n2;

if (soma >= 60) {
    alert("Parabéns! Você foi APROVADO com " + soma + " pontos.");
} else {
    let falta = 60 - soma;
    alert("Você foi REPROVADO. Faltaram " + falta + " pontos para aprovação.");
}
