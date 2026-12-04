import { Duracao } from "../model/Duracao.ts";

// Antes de rodar, escreva ao lado de cada new qual assinatura você acha que casa.
const aula = new Duracao(90);       // Assinatura (minutos: number)
const filme = new Duracao(2, 15);   // Assinatura (horas: number, minutos: number)

aula.exibir();
filme.exibir();

// Experimente: escreva new Duracao(1, 2, 3) e depois new Duracao("90").
// Leia o que o tsc responde em cada caso.
