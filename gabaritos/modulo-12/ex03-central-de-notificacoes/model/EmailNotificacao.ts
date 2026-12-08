import { Notificacao } from "./Notificacao.ts";

export class EmailNotificacao extends Notificacao {
    override enviar(): void {
        super.enviar();
        console.log("  (via email, com assunto formatado)");
    }
}
