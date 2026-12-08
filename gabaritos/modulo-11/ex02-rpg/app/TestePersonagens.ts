import { Guerreiro } from "../model/Guerreiro.ts";
import { Personagem } from "../model/Personagem.ts";

console.log("1. Um personagem generico:");
const merlin = new Personagem("Merlin", "Mago", 10);
merlin.exibirInfo();
merlin.atacar(20);
merlin.descansar(4);
merlin.usarHabilidade();

console.log("\n2. Um guerreiro:");
const conan = new Guerreiro("Conan", 8, "Espada de Ferro", true);
conan.exibirInfo();
conan.atacar(15);
conan.usarHabilidade();

console.log("\n3. So o guerreiro faz:");
conan.defender();
conan.berrar();

console.log("\n4. Guerreiro guardado como Personagem:");
const arthur: Personagem = new Guerreiro("Arthur", 12, "Excalibur", true);
// Roda a versão do Guerreiro: quem decide é o objeto criado, não o tipo da variável
arthur.usarHabilidade();
