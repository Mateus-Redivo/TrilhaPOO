package exception;

public class LotacaoException extends Exception {
    public LotacaoException(int restantes) {
        super("Restam so " + restantes + " lugar(es).");
    }
}
