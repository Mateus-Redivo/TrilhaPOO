import { CaixaDeSom } from "../model/CaixaDeSom.ts";
import { Microfone } from "../model/Microfone.ts";
import { Smartphone } from "../model/Smartphone.ts";
import type { Gravavel } from "../types/Gravavel.ts";
import type { Reproduzivel } from "../types/Reproduzivel.ts";

const caixa = new CaixaDeSom("Caixa JBL");
const microfone = new Microfone("Microfone de estudio");
const celular = new Smartphone("Galaxy S24");

console.log("--- Reproduzivel ---");
const reproduzem: Reproduzivel[] = [caixa, celular];
for (const aparelho of reproduzem) {
    aparelho.tocar();
}

console.log("\n--- Gravavel ---");
const gravam: Gravavel[] = [microfone, celular];
for (const aparelho of gravam) {
    aparelho.gravar("nota de voz");
}

console.log("\n--- Compartilhavel ---");
celular.compartilhar("grupo da familia");
