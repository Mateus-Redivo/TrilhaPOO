package model;

public abstract class Ingresso {
    private String filme;
    private double precoBase;

    public Ingresso(String filme, double precoBase) {
        this.filme = filme;
        this.precoBase = precoBase;
    }

    public abstract double calcularPreco();

    public String descricao() {
        return "Ingresso";
    }

    public String getFilme() {
        return filme;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    // Escrito uma vez: descricao() e calcularPreco() variam conforme o objeto real
    @Override
    public String toString() {
        return descricao() + " - " + filme + " - R$ " + calcularPreco();
    }
}
