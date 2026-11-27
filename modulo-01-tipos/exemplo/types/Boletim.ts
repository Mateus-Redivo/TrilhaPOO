import type { Situacao } from "./Situacao.ts";

// O resultado que queremos produzir para cada aluno.
// Repare que ele USA o tipo Situacao: tipos podem ser montados a partir de outros tipos.
export interface Boletim {
    nome: string;
    media: number;
    situacao: Situacao;
}
