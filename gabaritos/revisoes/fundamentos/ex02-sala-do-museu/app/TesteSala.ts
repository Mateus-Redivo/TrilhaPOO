import { Sala } from "../model/Sala.ts";

const azul = new Sala("Azul", 30);
const ocre = new Sala("Ocre", 8);

console.log(`Azul entra 25: ${azul.entrar(25)}`);
console.log(`Azul entra 10: ${azul.entrar(10)}`);
console.log(`Ocre entra 3: ${ocre.entrar(3)}`);
console.log(`Azul sai 5: ${azul.sair(5)}`);
console.log(`Ocre sai 4: ${ocre.sair(4)}`);
console.log(`Vagas na Azul: ${azul.vagas()}`);
console.log(`Vagas na Ocre: ${ocre.vagas()}`);
