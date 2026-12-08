import { Moto } from "../model/Moto.ts";

const moto = new Moto("Honda", "CB 500", 2024, 500, true);
moto.exibirInfo();
moto.fazerBarulho();

console.log("");
moto.empinar();

console.log("");
moto.acelerar(30);
moto.empinar();

// frear veio de graça da classe mãe
console.log("");
moto.frear(10);
