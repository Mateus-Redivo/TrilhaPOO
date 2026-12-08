import type { Animal } from "../model/Animal.ts";
import { Cachorro } from "../model/Cachorro.ts";
import { Gato } from "../model/Gato.ts";
import { Passaro } from "../model/Passaro.ts";

const rex = new Cachorro("Rex", 3);
rex.emitirSom();
rex.emitirSom(3);

console.log("\n--- Lista polimorfica ---");
const animais: Animal[] = [rex, new Gato("Mimi", 2), new Passaro("Bibi", 1, true)];
for (const animal of animais) {
    // emitirSom é o mesmo para todos; o som() chamado lá dentro é o do objeto real
    animal.emitirSom();
}

console.log("\n--- Informacoes ---");
for (const animal of animais) {
    animal.exibirInfo();
}
