package util;

public class Regras {
    private Regras() {
    }

    public static boolean nomeValido(String nome) {
        return nome != null && !nome.trim().isEmpty();
    }

    public static boolean pontosValidos(int pontos) {
        return pontos > 0;
    }
}
