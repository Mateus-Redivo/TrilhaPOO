// Ponto de partida: funciona, mas pede refatoração
const n1 = "Ana";
const c1: string = "estudante";
const q1 = 2;
let t1 = q1 * 20;
if (c1 === "estudante") {
    t1 = t1 * 0.5;
} else if (c1 === "idoso") {
    t1 = t1 * 0.4;
}
if (q1 >= 4) {
    t1 = t1 - 8;
}
console.log("Cliente: " + n1);
console.log("Entradas: " + q1);
console.log("Total: R$ " + t1.toFixed(2));
console.log("---");

const n2 = "Bia";
const c2: string = "comum";
const q2 = 4;
let t2 = q2 * 20;
if (c2 === "estudante") {
    t2 = t2 * 0.5;
} else if (c2 === "idoso") {
    t2 = t2 * 0.4;
}
if (q2 >= 4) {
    t2 = t2 - 8;
}
console.log("Cliente: " + n2);
console.log("Entradas: " + q2);
console.log("Total: R$ " + t2.toFixed(2));
console.log("---");

const n3 = "Caio";
const c3: string = "idoso";
const q3 = 1;
let t3 = q3 * 20;
if (c3 === "estudante") {
    t3 = t3 * 0.5;
} else if (c3 === "idoso") {
    t3 = t3 * 0.4;
}
if (q3 >= 4) {
    t3 = t3 - 8;
}
console.log("Cliente: " + n3);
console.log("Entradas: " + q3);
console.log("Total: R$ " + t3.toFixed(2));
console.log("---");

const x = t1 + t2 + t3;
console.log("Arrecadado: R$ " + x.toFixed(2));

export {};
