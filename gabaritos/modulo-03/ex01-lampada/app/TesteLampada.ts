import { Lampada } from "../model/Lampada.ts";

const sala = new Lampada("Sala");
const quarto = new Lampada("Quarto");

sala.ligar();
console.log("--- Estado apos ligar Sala ---");
sala.exibirEstado();
quarto.exibirEstado();

console.log();
sala.ajustarIntensidade(40);
quarto.ajustarIntensidade(60);

console.log();
sala.desligar();
quarto.desligar();
console.log("--- Estado final ---");
sala.exibirEstado();
quarto.exibirEstado();
