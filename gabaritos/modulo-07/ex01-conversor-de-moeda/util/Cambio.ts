export class Cambio {
    // Cotação fixa, só para o exercício
    static readonly TAXA_DOLAR = 5.2;

    private constructor() {}

    static paraReais(valorEmDolares: number): number {
        return valorEmDolares * Cambio.TAXA_DOLAR;
    }

    static paraDolares(valorEmReais: number): number {
        return valorEmReais / Cambio.TAXA_DOLAR;
    }
}
