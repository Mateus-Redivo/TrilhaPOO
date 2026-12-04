// Registro (só dados) de uma pessoa na versão procedural.
// Aqui a interface apenas DESCREVE os dados: nenhum comportamento mora nela.
export interface Pessoa {
    readonly nome: string;
    peso: number;   // Em quilogramas
    altura: number; // Em metros
}
