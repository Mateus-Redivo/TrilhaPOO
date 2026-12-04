import { Estacionamento } from "../model/Estacionamento.ts";

const estacionamento = new Estacionamento("Estacionamento Central");

console.log("--- Estado inicial ---");
estacionamento.exibirTodasAsVagas();
console.log();

estacionamento.estacionarEm(2, "ABC1234");
estacionamento.estacionarEm(2, "XYZ9876"); // Deve avisar que já está ocupada
estacionamento.estacionarEm(7, "QQQ0000"); // Vaga inexistente
console.log();

estacionamento.liberarVaga(2);
console.log("--- Estado final ---");
estacionamento.exibirTodasAsVagas();
