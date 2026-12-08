// VERSÃO "ANTES": funciona, mas repare nos problemas:
//   1. O cálculo da média e a regra de aprovação foram copiados três vezes.
//   2. Mudar a nota de corte exige mexer em três lugares.
//   3. Os dados de cada aluno estão soltos, em variáveis numeradas.

console.log("=== SISTEMA DE NOTAS ===\n");

const nome1 = "Ana";
const prova1a = 8;
const prova1b = 6.5;
const trabalho1 = 9;
const media1 = (prova1a + prova1b + trabalho1) / 3;
let situacao1;
if (media1 >= 6) {
    situacao1 = "Aprovado";
} else if (media1 >= 4) {
    situacao1 = "Recuperacao";
} else {
    situacao1 = "Reprovado";
}
console.log(`${nome1}: media ${media1.toFixed(2)} - ${situacao1}`);

const nome2 = "Bruno";
const prova2a = 5;
const prova2b = 4.5;
const trabalho2 = 6;
const media2 = (prova2a + prova2b + trabalho2) / 3;
let situacao2;
if (media2 >= 6) {
    situacao2 = "Aprovado";
} else if (media2 >= 4) {
    situacao2 = "Recuperacao";
} else {
    situacao2 = "Reprovado";
}
console.log(`${nome2}: media ${media2.toFixed(2)} - ${situacao2}`);

const nome3 = "Carla";
const prova3a = 3;
const prova3b = 2.5;
const trabalho3 = 4;
const media3 = (prova3a + prova3b + trabalho3) / 3;
let situacao3;
if (media3 >= 6) {
    situacao3 = "Aprovado";
} else if (media3 >= 4) {
    situacao3 = "Recuperacao";
} else {
    situacao3 = "Reprovado";
}
console.log(`${nome3}: media ${media3.toFixed(2)} - ${situacao3}`);

const mediaTurma = (media1 + media2 + media3) / 3;
console.log(`\nMedia da turma: ${mediaTurma.toFixed(2)}`);
