import { Oficina } from "../model/Oficina.ts";
import { Palestra } from "../model/Palestra.ts";
import { Programacao } from "../model/Programacao.ts";
import { Vernissage } from "../model/Vernissage.ts";

const programacao = new Programacao();
programacao.adicionar(new Oficina("Gravura", "10h"));
programacao.adicionar(new Palestra("Restauro", "14h"));
programacao.adicionar(new Vernissage("Cais", "19h"));

const entrou = programacao.adicionar(new Palestra("Gravura", "10h"));
console.log(`Repetida entrou: ${entrou}`);
programacao.imprimir();
