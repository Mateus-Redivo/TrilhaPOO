// Contrato: diz o que precisa existir, nunca como
export interface Pagavel {
    readonly nome: string;
    pagamento(): number;
}
