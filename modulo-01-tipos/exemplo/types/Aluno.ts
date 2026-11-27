// Descreve a FORMA de um aluno: quais dados ele tem e de que tipo cada um é.
// Um tipo não executa nada: ele é só uma regra que o tsc usa para conferir o código.
export interface Aluno {
    readonly nome: string; // readonly: depois de criado, o nome não pode ser trocado
    notas: number[];       // uma lista de números
    observacao?: string;   // o "?" quer dizer opcional: pode existir ou não
}
