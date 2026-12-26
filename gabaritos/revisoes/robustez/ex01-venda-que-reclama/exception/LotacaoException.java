package exception;

public class LotacaoException extends Exception {
    private int restantes;

    public LotacaoException(int pedidos, int restantes) {
        super("Pedidos " + pedidos + ", restam " + restantes + ".");
        this.restantes = restantes;
    }

    public int getRestantes() {
        return restantes;
    }
}
