// Registro (so dados) de uma pessoa na versao procedural.
// Aqui a interface apenas DESCREVE os dados: nenhum comportamento mora nela.
export interface Pessoa {
    readonly nome: string;
    peso: number;   // em quilogramas
    altura: number; // em metros
}
