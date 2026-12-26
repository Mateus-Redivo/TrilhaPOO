package exception;

public class SessaoNaoEncontradaException extends Exception {
    public SessaoNaoEncontradaException(int numero) {
        super("Sessao " + numero + " nao existe.");
    }
}
