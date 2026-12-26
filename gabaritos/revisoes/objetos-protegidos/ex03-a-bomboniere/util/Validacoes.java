package util;

public class Validacoes {
    private Validacoes() {
    }

    public static boolean precoValido(double preco) {
        return preco > 0;
    }

    public static boolean quantidadeValida(int quantidade) {
        return quantidade > 0;
    }
}
