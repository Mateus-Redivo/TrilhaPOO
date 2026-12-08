import { Termostato } from "../model/Termostato.ts";

// 1. Termostato válido
const sala = new Termostato(16, 28, 22);
console.log(`${sala}`);

// 2 e 3. A faixa não pode invadir a si mesma
sala.minima = 30;
sala.maxima = 10;

// 4. Fora do limite do aparelho
sala.minima = -80;

// 5. Aquecendo
sala.aquecer(3);
sala.aquecer(50);

// 6. Resfriando demais
sala.resfriar(20);

// 7. Aquecer com número negativo seria resfriar disfarçado
sala.aquecer(-5);

// 8. Trio impossível no construtor
const quebrado = new Termostato(40, 10, 100);
console.log(`${quebrado}`);

// 9. O primeiro objeto continua íntegro
console.log(`${sala}`);
