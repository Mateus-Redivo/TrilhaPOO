export class Notificacao {
    readonly destinatario: string;
    readonly mensagem: string;

    constructor(destinatario: string, mensagem: string) {
        this.destinatario = destinatario;
        this.mensagem = mensagem;
    }

    enviar(): void {
        console.log(`Enviando para ${this.destinatario}: ${this.mensagem}`);
    }
}
