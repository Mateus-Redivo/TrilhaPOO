package model;

public class Cartao implements Pagamento, Estornavel {
    private double limite;

    public Cartao(double limite) {
        this.limite = limite;
    }

    @Override
    public boolean pagar(double valor) {
        if (valor > limite) {
            return false;
        }
        limite = limite - valor;
        return true;
    }

    @Override
    public String nome() {
        return "Cartao";
    }

    @Override
    public void estornar(double valor) {
        limite = limite + valor;
        System.out.println("Cartao estornado: R$ " + valor);
    }
}
