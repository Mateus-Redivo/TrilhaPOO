import { Retangulo } from "../model/Retangulo.ts";

const ret = new Retangulo(4, 2);   // Assinatura (largura, altura): dois números
ret.exibirDados();

const quadrado = new Retangulo(5); // Assinatura (lado): um número só, vira quadrado
quadrado.exibirDados();

const padrao = new Retangulo();    // Assinatura (): nenhum argumento, 1 x 1
padrao.exibirDados();
