import { Retangulo } from "../model/Retangulo.ts";

const ret = new Retangulo(4, 2);   // assinatura (largura, altura): dois numeros
ret.exibirDados();

const quadrado = new Retangulo(5); // assinatura (lado): um numero so, vira quadrado
quadrado.exibirDados();

const padrao = new Retangulo();    // assinatura (): nenhum argumento, 1 x 1
padrao.exibirDados();
