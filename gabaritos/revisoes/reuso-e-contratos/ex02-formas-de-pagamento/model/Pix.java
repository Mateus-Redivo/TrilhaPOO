package model;

public class Pix implements Pagamento, Estornavel {
    @Override
    public boolean pagar(double valor) {
        return true;
    }

    @Override
    public String nome() {
        return "Pix";
    }

    @Override
    public void estornar(double valor) {
        System.out.println("Pix devolvido: R$ " + valor);
    }
}
