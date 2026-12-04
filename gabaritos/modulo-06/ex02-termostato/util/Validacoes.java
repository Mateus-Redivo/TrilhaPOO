package util;

/**
 * As três regras do termostato, cada uma escrita UMA vez.
 *
 * Repare que nenhuma delas guarda estado: são funções puras de apoio, por isso
 * static. Quem sabe qual é a máxima ATUAL do aparelho é o objeto Termostato;
 * aqui só mora a regra, não o dado.
 */
public class Validacoes {

    public static final int MINIMA_ABSOLUTA = -50;
    public static final int MAXIMA_ABSOLUTA = 60;

    private Validacoes() {
        // Classe utilitária: não faz sentido instanciar
    }

    // Regra 1: nenhum valor escapa dos limites do aparelho
    public static boolean dentroDaFaixaAbsoluta(int temperatura) {
        if (temperatura < MINIMA_ABSOLUTA || temperatura > MAXIMA_ABSOLUTA) {
            System.out.println("Erro: temperatura fora da faixa permitida ("
                    + MINIMA_ABSOLUTA + " a " + MAXIMA_ABSOLUTA + ").");
            return false;
        }
        return true;
    }

    /*
     * Regra 2: o coração do exercício.
     * O método recebe DOIS parâmetros porque a regra fala sobre o par, não
     * sobre um valor solto. Quem chama é que decide qual dos dois é o valor
     * novo e qual é o que o objeto já tinha.
     */
    public static boolean faixaValida(int minima, int maxima) {
        return minima < maxima;
    }

    // Regra 3: a temperatura atual respeita a faixa configurada
    public static boolean valorNaFaixa(int valor, int minima, int maxima) {
        return valor >= minima && valor <= maxima;
    }
}
