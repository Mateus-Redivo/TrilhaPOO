// Verifica a trilha inteira: roda o tsc e executa todos os programas de entrada.
// Uso: npm run verificar
//
// Um "programa de entrada" é um arquivo que fica numa pasta app/ ou que se chama
// App.ts, Main.ts ou Teste*.ts. Programas interativos (que usam readline) são
// pulados, porque esperariam o teclado.
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const IGNORADAS = new Set(["node_modules", ".git", "scripts"]);

function listarArquivos(pasta: string): string[] {
    const arquivos: string[] = [];
    for (const entrada of readdirSync(pasta, { withFileTypes: true })) {
        if (IGNORADAS.has(entrada.name)) {
            continue;
        }
        const caminho = join(pasta, entrada.name);
        if (entrada.isDirectory()) {
            arquivos.push(...listarArquivos(caminho));
        } else if (entrada.name.endsWith(".ts")) {
            arquivos.push(caminho);
        }
    }
    return arquivos;
}

function ehProgramaDeEntrada(caminho: string): boolean {
    const normalizado = caminho.replaceAll("\\", "/");
    const nome = normalizado.split("/").pop() ?? "";
    return normalizado.includes("/app/") || /^(App|Main|Teste.*)\.ts$/.test(nome);
}

console.log("1) Verificando tipos com tsc...");
const tsc = spawnSync("npx", ["tsc", "--noEmit"], { stdio: "inherit", shell: true });
let falhas = tsc.status === 0 ? 0 : 1;
console.log(tsc.status === 0 ? "   tsc: OK\n" : "   tsc: FALHOU\n");

console.log("2) Executando os programas de entrada...");
for (const arquivo of listarArquivos(".").filter(ehProgramaDeEntrada)) {
    if (readFileSync(arquivo, "utf8").includes("node:readline")) {
        console.log(`   PULADO (interativo): ${arquivo}`);
        continue;
    }
    const execucao = spawnSync(process.execPath, [arquivo], { encoding: "utf8", timeout: 10000 });
    if (execucao.status === 0) {
        console.log(`   OK: ${arquivo}`);
    } else {
        falhas++;
        console.log(`   FALHOU: ${arquivo}`);
        console.log(execucao.stderr);
    }
}

console.log(falhas === 0 ? "\nTudo certo." : `\n${falhas} problema(s) encontrado(s).`);
process.exit(falhas === 0 ? 0 : 1);
