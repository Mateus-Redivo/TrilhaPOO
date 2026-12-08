import type { Notificacao } from "./Notificacao.ts";

export class CentralDeNotificacoes {
    private _fila: Notificacao[] = [];

    adicionar(notificacao: Notificacao): void {
        this._fila.push(notificacao);
    }

    // Não conhece nenhuma filha: um tipo novo não muda esta classe
    enviarTodas(): void {
        for (const notificacao of this._fila) {
            notificacao.enviar();
        }
    }
}
