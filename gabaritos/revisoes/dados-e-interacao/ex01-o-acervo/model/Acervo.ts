import type { Obra } from "../types/Obra.ts";

export class Acervo {
    private obras = new Map<string, Obra>();

    adicionar(obra: Obra): boolean {
        if (this.obras.has(obra.codigo)) {
            return false;
        }
        this.obras.set(obra.codigo, obra);
        return true;
    }

    buscar(codigo: string): Obra | undefined {
        return this.obras.get(codigo);
    }

    anterioresA(ano: number): readonly Obra[] {
        return [...this.obras.values()].filter((obra) => obra.ano < ano);
    }

    get quantidade(): number {
        return this.obras.size;
    }
}
