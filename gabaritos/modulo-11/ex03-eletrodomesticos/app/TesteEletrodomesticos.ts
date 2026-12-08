import { Geladeira } from "../model/Geladeira.ts";
import { Microondas } from "../model/Microondas.ts";

const geladeira = new Geladeira("Brastemp", 220, 150);
const microondas = new Microondas("Electrolux", 110, 1200, 10);
geladeira.ligar();
microondas.ligar();

console.log("\n--- Geladeira ---");
geladeira.exibirInfo();
console.log("\n--- Microondas ---");
microondas.exibirInfo();

console.log("");
geladeira.resfriar(3);
geladeira.resfriar(15);

console.log("");
microondas.aquecer(5);
microondas.aquecer(20);
