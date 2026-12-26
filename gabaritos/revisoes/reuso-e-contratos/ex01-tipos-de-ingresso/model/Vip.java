package model;

public class Vip extends Inteira {
    private static final double ADICIONAL = 15.0;

    public Vip(String filme, double precoBase) {
        super(filme, precoBase);
    }

    @Override
    public double calcularPreco() {
        return super.calcularPreco() + ADICIONAL;
    }

    @Override
    public String descricao() {
        return super.descricao() + " VIP";
    }
}
