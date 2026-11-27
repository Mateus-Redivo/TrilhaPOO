// Quando o SIGNIFICADO dos argumentos muda conforme a forma da chamada,
// usamos ASSINATURAS DE SOBRECARGA (overload signatures):
//   new Duracao(90)      -> 90 minutos
//   new Duracao(1, 30)   -> 1 hora e 30 minutos
export class Duracao {
    private totalDeMinutos: number;

    // 1. As assinaturas: so o que vem aqui e visivel para quem usa a classe.
    //    Elas nao tem corpo e terminam em ponto e virgula.
    constructor(minutos: number);
    constructor(horas: number, minutos: number);

    // 2. A implementacao: UMA so, com corpo. Precisa aceitar todas as formas
    //    acima, por isso o segundo parametro e opcional. Quem chama NAO
    //    enxerga esta assinatura, so as duas de cima.
    constructor(horasOuMinutos: number, minutos?: number) {
        if (minutos === undefined) {
            // forma new Duracao(90): o unico numero ja sao os minutos
            this.totalDeMinutos = horasOuMinutos;
        } else {
            // forma new Duracao(1, 30): o primeiro numero sao horas
            this.totalDeMinutos = horasOuMinutos * 60 + minutos;
        }
    }

    exibir(): void {
        const horas = Math.floor(this.totalDeMinutos / 60);
        const resto = this.totalDeMinutos % 60;
        console.log(`${this.totalDeMinutos} minutos (${horas}h e ${resto}min)`);
    }
}
