package model;

public interface Pagamento {
    boolean pagar(double valor);

    String nome();
}
