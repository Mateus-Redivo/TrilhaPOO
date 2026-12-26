import { Ingresso } from "../model/Ingresso.ts";

console.log(`${new Ingresso("Aguas")}`);
console.log(`${new Ingresso("Retratos", 32)}`);
console.log(`${new Ingresso("Retratos", 16, "Bia")}`);
console.log(`${Ingresso.cortesia("Aguas", "Caio")}`);
