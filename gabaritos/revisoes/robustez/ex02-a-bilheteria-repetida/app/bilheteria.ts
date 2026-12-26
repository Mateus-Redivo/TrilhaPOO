import { Compra } from "../model/Compra.ts";

const compras = [new Compra("Ana", "estudante", 2), new Compra("Bia", "comum", 4), new Compra("Caio", "idoso", 1)];

for (const compra of compras) {
    compra.imprimir();
}
const arrecadado = compras.reduce((soma, compra) => soma + compra.total(), 0);
console.log(`Arrecadado: R$ ${arrecadado.toFixed(2)}`);
