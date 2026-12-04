package app;

import model.Retangulo;

public class TesteRetangulo {

    public static void main(String[] args) {
        Retangulo ret = new Retangulo(4, 2); // Construtor (double, double)
        ret.exibirDados();

        Retangulo quadrado = new Retangulo(5); // Construtor (double), vira quadrado
        quadrado.exibirDados();

        Retangulo padrao = new Retangulo(); // Construtor sem parâmetros
        padrao.exibirDados();
    }
}
