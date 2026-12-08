import { Circulo } from "../model/Circulo.ts";
import type { Forma } from "../model/Forma.ts";
import { Quadrado } from "../model/Quadrado.ts";
import { Triangulo } from "../model/Triangulo.ts";

const formas: Forma[] = [new Circulo(3), new Quadrado(4), new Circulo(5), new Triangulo(3, 4)];

for (const forma of formas) {
    console.log(`${forma}`);
}
