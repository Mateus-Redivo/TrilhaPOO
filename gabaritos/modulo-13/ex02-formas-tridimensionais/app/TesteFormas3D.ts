import { Cilindro } from "../model/Cilindro.ts";
import { Cubo } from "../model/Cubo.ts";
import { Esfera } from "../model/Esfera.ts";
import type { FormaTridimensional } from "../model/FormaTridimensional.ts";

const formas: FormaTridimensional[] = [new Cubo(3), new Esfera(2), new Cilindro(2, 5)];

for (const forma of formas) {
    forma.exibirInfo();
}

const volumeTotal = formas.reduce((soma, forma) => soma + forma.volume(), 0);
console.log(`\nVolume total: ${volumeTotal.toFixed(2)}`);
