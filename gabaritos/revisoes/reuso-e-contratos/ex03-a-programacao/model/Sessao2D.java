package model;

public class Sessao2D extends Sessao implements Promocional {
    public Sessao2D(String filme, String horario) {
        super(filme, horario);
    }

    @Override
    public double preco() {
        return 20;
    }

    @Override
    public String tipo() {
        return "2D";
    }

    @Override
    public double aplicarDesconto(double preco) {
        return preco / 2;
    }
}
