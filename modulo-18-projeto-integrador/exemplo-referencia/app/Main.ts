import { createInterface } from "node:readline/promises";
import { Estoque } from "../model/Estoque.ts";
import { Produto } from "../model/Produto.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const estoque = new Estoque();

// Produtos de teste, para não começar do zero
estoque.cadastrar(new Produto(1, "Teclado mecanico", 250));
estoque.cadastrar(new Produto(2, "Mouse sem fio", 90));

function listar(produtos: readonly Produto[]): void {
    if (produtos.length === 0) {
        console.log("Nenhum produto encontrado.");
    }
    for (const produto of produtos) {
        console.log(`${produto}`);
    }
}

async function cadastrar(): Promise<void> {
    const id = await teclado.lerInteiro("Codigo: ", 1, 99999);
    const nome = await teclado.lerTexto("Nome: ");
    const preco = await teclado.lerNumero("Preco: ");
    if (preco <= 0) {
        console.log("O preco precisa ser maior que zero.");
        return;
    }
    const criado = estoque.cadastrar(new Produto(id, nome, preco));
    console.log(criado ? "Produto cadastrado." : "Ja existe um produto com esse codigo.");
}

async function movimentar(): Promise<void> {
    const produto = estoque.buscarPorId(await teclado.lerNumero("Codigo: "));
    if (produto === undefined) {
        console.log("Produto nao encontrado.");
        return;
    }
    const variacao = await teclado.lerNumero("Quantidade (negativa para retirar): ");
    console.log(produto.movimentar(variacao) ? `${produto}` : "Quantidade invalida ou insuficiente.");
}

async function remover(): Promise<void> {
    const removido = estoque.remover(await teclado.lerNumero("Codigo: "));
    console.log(removido ? "Produto removido." : "Produto nao encontrado.");
}

let opcao = -1;
while (opcao !== 0) {
    console.log("\n===== ESTOQUE =====");
    console.log("1-Cadastrar 2-Movimentar 3-Remover 4-Buscar por nome 5-Listar 0-Sair");
    opcao = await teclado.lerInteiro("Escolha uma opcao: ", 0, 5);
    switch (opcao) {
        case 1:
            await cadastrar();
            break;
        case 2:
            await movimentar();
            break;
        case 3:
            await remover();
            break;
        case 4:
            listar(estoque.buscarPorNome(await teclado.lerTexto("Nome: ")));
            break;
        case 5:
            listar(estoque.produtos);
            break;
    }
}
console.log("Ate mais.");
rl.close();
