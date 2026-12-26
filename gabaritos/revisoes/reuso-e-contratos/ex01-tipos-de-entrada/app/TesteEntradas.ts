import { ComGuia } from "../model/ComGuia.ts";
import type { Entrada } from "../model/Entrada.ts";
import { Inteira } from "../model/Inteira.ts";
import { Meia } from "../model/Meia.ts";

const entradas: Entrada[] = [new Inteira("Ana", 20), new Meia("Bia", 20), new ComGuia("Caio", 20)];

for (const entrada of entradas) {
    console.log(`${entrada}`);
}
const total = entradas.reduce((soma, entrada) => soma + entrada.preco(), 0);
console.log(`Total: R$ ${total.toFixed(2)}`);
