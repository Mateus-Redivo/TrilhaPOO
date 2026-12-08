import { Notificacao } from "./Notificacao.ts";

export class SmsNotificacao extends Notificacao {
    override enviar(): void {
        super.enviar();
        console.log("  (via SMS, cortada em 160 caracteres)");
    }
}
