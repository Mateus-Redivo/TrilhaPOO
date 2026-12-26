package model;

public class Inteira extends Ingresso {
    public Inteira(String filme, double precoBase) {
        super(filme, precoBase);
    }

    @Override
    public double calcularPreco() {
        return getPrecoBase();
    }

    @Override
    public String descricao() {
        return "Inteira";
    }
}
