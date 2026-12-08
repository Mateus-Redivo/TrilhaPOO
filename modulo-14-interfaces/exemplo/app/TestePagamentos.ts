import { Freelancer } from "../model/Freelancer.ts";
import { FuncionarioClt } from "../model/FuncionarioClt.ts";
import type { Avaliavel } from "../types/Avaliavel.ts";
import type { Pagavel } from "../types/Pagavel.ts";

const maria = new FuncionarioClt("Maria", 4200);
const joao = new Freelancer("Joao", 90);
joao.registrarHoras(30);
joao.avaliar(5);
joao.avaliar(4);

// Não é uma classe: tem o formato, então o tsc aceita como Pagavel
const bolsa: Pagavel = { nome: "Bolsa de estagio", pagamento: () => 1500 };

const folha: Pagavel[] = [maria, joao, bolsa];
let total = 0;
for (const item of folha) {
    console.log(`${item.nome} recebe R$ ${item.pagamento().toFixed(2)}`);
    total += item.pagamento();
}
console.log(`Total da folha: R$ ${total.toFixed(2)}`);

// O mesmo objeto visto por outro contrato
const avaliado: Avaliavel = joao;
console.log(`\nMedia de ${joao.nome}: ${avaliado.media().toFixed(1)}`);

// Interface não existe na execução: para testar, pergunte pelo método
for (const item of folha) {
    console.log(`${item.nome} pode ser avaliado? ${"avaliar" in item ? "sim" : "nao"}`);
}
