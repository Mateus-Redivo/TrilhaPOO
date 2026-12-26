import { Guia } from "../model/Guia.ts";
import { Visita } from "../model/Visita.ts";

const visita = new Visita(new Guia("Rosa", ["portugues", "libras"]), "14h", 5);

console.log(visita.inscrever("ingles", 2));
console.log(visita.inscrever("libras", 4));
console.log(visita.inscrever("portugues", 2));
console.log(visita.resumo());
