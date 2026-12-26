package model;

public class Meia extends Ingresso {
    public Meia(String filme, double precoBase) {
        super(filme, precoBase);
    }

    @Override
    public double calcularPreco() {
        return getPrecoBase() / 2;
    }

    @Override
    public String descricao() {
        return "Meia";
    }
}
