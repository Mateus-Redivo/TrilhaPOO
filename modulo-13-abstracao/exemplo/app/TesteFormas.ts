import { Circulo } from "../model/Circulo.ts";
import type { Forma } from "../model/Forma.ts";
import { Retangulo } from "../model/Retangulo.ts";

const formas: Forma[] = [
    new Retangulo(4, 6, "amarelo"),
    new Circulo(3, "rosa"),
    new Retangulo(2, 2, "roxo"),
];

console.log("=== Cada forma responde do seu jeito ===");
for (const forma of formas) {
    console.log(forma.descricao());
}

// reduce acumula um valor percorrendo o array; o 0 é o ponto de partida
const areaTotal = formas.reduce((soma, forma) => soma + forma.area(), 0);
console.log(`\nArea total: ${areaTotal.toFixed(2)}`);

const maior = formas.reduce((atual, forma) => (forma.area() > atual.area() ? forma : atual));
console.log(`Maior forma: ${maior.nome} ${maior.cor}`);
