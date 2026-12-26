package model;

public class Sessao3D extends Sessao implements Promocional {
    public Sessao3D(String filme, String horario) {
        super(filme, horario);
    }

    @Override
    public double preco() {
        return 28;
    }

    @Override
    public String tipo() {
        return "3D";
    }

    @Override
    public double aplicarDesconto(double preco) {
        return preco - 8;
    }
}
