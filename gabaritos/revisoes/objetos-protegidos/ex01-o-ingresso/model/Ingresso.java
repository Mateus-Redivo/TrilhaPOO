package model;

public class Ingresso {
    private static final double PRECO_PADRAO = 30.0;
    private static final String SEM_POLTRONA = "livre";

    private String filme;
    private double preco;
    private String poltrona;

    public Ingresso(String filme) {
        this(filme, PRECO_PADRAO);
    }

    public Ingresso(String filme, double preco) {
        this(filme, preco, SEM_POLTRONA);
    }

    // Único construtor que atribui: mudar a inicialização mexe em um lugar só
    public Ingresso(String filme, double preco, String poltrona) {
        this.filme = filme;
        this.preco = preco;
        this.poltrona = poltrona;
    }

    public String getFilme() {
        return filme;
    }

    public double getPreco() {
        return preco;
    }

    public String getPoltrona() {
        return poltrona;
    }

    @Override
    public String toString() {
        return filme + " | poltrona " + poltrona + " | R$ " + preco;
    }
}
