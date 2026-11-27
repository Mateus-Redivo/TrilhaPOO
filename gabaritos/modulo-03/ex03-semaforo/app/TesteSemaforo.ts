import { Semaforo } from "../model/Semaforo.ts";

const semaforo = new Semaforo("Rua A com Rua B");

for (let i = 0; i < 5; i++) {
    semaforo.avancar();
    semaforo.exibirEstado();
}

console.log();
semaforo.forcarVermelho();
semaforo.exibirEstado();
