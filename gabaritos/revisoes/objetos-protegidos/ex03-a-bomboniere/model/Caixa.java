package model;

public class Caixa {
    private double total;

    public boolean vender(Produto produto, int quantidade) {
        if (!produto.retirar(quantidade)) {
            return false;
        }
        total = total + produto.getPreco() * quantidade;
        return true;
    }

    public double getTotal() {
        return total;
    }
}
