import type { Aluno } from "../types/Aluno.ts";
import type { Boletim } from "../types/Boletim.ts";
import type { Situacao } from "../types/Situacao.ts";

// Passo 2 da receita: funções que USAM os tipos criados no passo 1.
// Cada parâmetro e cada retorno tem tipo declarado: é o "contrato" da função.

// Calcula a média de uma lista de notas. Lista vazia tem média 0.
export function calcularMedia(notas: number[]): number {
    if (notas.length === 0) {
        return 0;
    }
    let soma = 0;
    for (const nota of notas) {
        soma += nota;
    }
    return soma / notas.length;
}

// O retorno é do tipo Situacao: só pode devolver uma das três palavras permitidas.
export function classificar(media: number): Situacao {
    if (media >= 7) {
        return "aprovado";
    } else if (media >= 5) {
        return "recuperacao";
    }
    return "reprovado";
}

// Recebe um Aluno e devolve um Boletim.
export function gerarBoletim(aluno: Aluno): Boletim {
    const media = calcularMedia(aluno.notas);
    return { nome: aluno.nome, media, situacao: classificar(media) };
}

// Transforma um Boletim em texto, pronto para imprimir.
export function descreverBoletim(boletim: Boletim): string {
    return `${boletim.nome}: media ${boletim.media.toFixed(1)} (${boletim.situacao})`;
}
