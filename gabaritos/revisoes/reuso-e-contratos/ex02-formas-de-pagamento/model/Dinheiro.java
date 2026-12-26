package model;

public class Dinheiro implements Pagamento {
    @Override
    public boolean pagar(double valor) {
        return true;
    }

    @Override
    public String nome() {
        return "Dinheiro";
    }
}
