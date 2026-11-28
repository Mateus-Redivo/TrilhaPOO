import { Temperatura } from "../model/Temperatura.ts";

const t = new Temperatura(25);

console.log(`${t}`);
console.log(`Celsius: ${t.celsius.toFixed(2)}`);
console.log(`Fahrenheit: ${t.fahrenheit.toFixed(2)}`);
console.log(`Kelvin: ${t.kelvin.toFixed(2)}`);

// So o celsius e guardado. Mudando ele, as outras duas escalas acompanham.
t.celsius = 0;
console.log();
console.log("Apos t.celsius = 0:");
console.log(`${t}`);

// t.fahrenheit = 100;   // descomente: TS2540, porque so existe o getter
