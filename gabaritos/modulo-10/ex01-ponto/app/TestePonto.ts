import { Ponto } from "../model/Ponto.ts";

const a = new Ponto(3, 4);
const b = new Ponto(3, 4);
const c = new Ponto(5, 4);

console.log(`a === b -> ${a === b}`);
console.log(`a.igualA(b) -> ${a.igualA(b)}`);
console.log(`a.igualA(c) -> ${a.igualA(c)}`);
console.log(`a.igualA(undefined) -> ${a.igualA(undefined)}`);

const d = a.movido(2, 0);
console.log(`a = ${a}, d = ${d}`);
console.log(`d.igualA(c) -> ${d.igualA(c)}`);
