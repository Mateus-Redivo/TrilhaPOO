import { Bateria } from "../model/Bateria.ts";
import type { Instrumento } from "../model/Instrumento.ts";
import { Violao } from "../model/Violao.ts";

const violao = new Violao("Violao classico");
const bateria = new Bateria("Bateria acustica");

violao.afinar(); // Sobrecarga: o tsc confere qual forma foi usada
violao.afinar(5); // Sobrecarga: é o mesmo corpo na execução
violao.tocar(); // Sobrescrita: decidida na execução, pelo objeto
bateria.tocar(); // Sobrescrita: decidida na execução, pelo objeto

console.log("\n--- Lista polimorfica ---");
const instrumentos: Instrumento[] = [violao, bateria];
for (const instrumento of instrumentos) {
    instrumento.tocar();
}
