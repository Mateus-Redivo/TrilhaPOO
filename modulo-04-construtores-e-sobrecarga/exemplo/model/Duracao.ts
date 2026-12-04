// Quando o SIGNIFICADO dos argumentos muda conforme a forma da chamada,
// usamos ASSINATURAS DE SOBRECARGA (overload signatures):
//   new Duracao(90)      -> 90 minutos
//   new Duracao(1, 30)   -> 1 hora e 30 minutos
export class Duracao {
    private totalDeMinutos: number;

    // 1. As assinaturas: só o que vem aqui é visível para quem usa a classe.
    //    Elas não têm corpo e terminam em ponto e vírgula.
    constructor(minutos: number);
    constructor(horas: number, minutos: number);

    // 2. A implementação: UMA só, com corpo. Precisa aceitar todas as formas
    //    acima, por isso o segundo parâmetro é opcional. Quem chama NÃO
    //    enxerga esta assinatura, só as duas de cima.
    constructor(horasOuMinutos: number, minutos?: number) {
        if (minutos === undefined) {
            // Forma new Duracao(90): o único número já são os minutos
            this.totalDeMinutos = horasOuMinutos;
        } else {
            // Forma new Duracao(1, 30): o primeiro número são horas
            this.totalDeMinutos = horasOuMinutos * 60 + minutos;
        }
    }

    exibir(): void {
        const horas = Math.floor(this.totalDeMinutos / 60);
        const resto = this.totalDeMinutos % 60;
        console.log(`${this.totalDeMinutos} minutos (${horas}h e ${resto}min)`);
    }
}
