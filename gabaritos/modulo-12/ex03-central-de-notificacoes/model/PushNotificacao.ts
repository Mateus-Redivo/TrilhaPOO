import { Notificacao } from "./Notificacao.ts";

export class PushNotificacao extends Notificacao {
    override enviar(): void {
        super.enviar();
        console.log("  (via push, com o icone do aplicativo)");
    }
}
