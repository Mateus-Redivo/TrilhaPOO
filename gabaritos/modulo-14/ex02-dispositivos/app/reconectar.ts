import type { Conectavel } from "../types/Conectavel.ts";

// Comportamento comum a qualquer Conectavel, escrito uma vez só
export function reconectar(aparelho: Conectavel): void {
    const rede = aparelho.rede;
    if (rede === undefined) {
        console.log(`${aparelho.nome} nao estava conectado.`);
        return;
    }
    aparelho.desconectar();
    aparelho.conectar(rede);
}
