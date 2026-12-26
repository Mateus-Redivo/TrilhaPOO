package model;

public class Compra {
    private static final double PRECO_INGRESSO = 30.0;
    private static final int IDADE_ADULTA = 18;
    private static final int IDADE_IDOSO = 60;
    private static final double FATOR_MEIA = 0.5;
    private static final int MINIMO_DO_COMBO = 4;
    private static final double DESCONTO_DO_COMBO = 10;

    private String cliente;
    private int idade;
    private int quantidade;

    public Compra(String cliente, int idade, int quantidade) {
        this.cliente = cliente;
        this.idade = idade;
        this.quantidade = quantidade;
    }

    public double total() {
        double total = quantidade * PRECO_INGRESSO;
        if (temMeia()) {
            total = total * FATOR_MEIA;
        }
        // O desconto do combo vem depois da meia: trocar a ordem muda o resultado
        if (quantidade >= MINIMO_DO_COMBO) {
            total = total - DESCONTO_DO_COMBO;
        }
        return total;
    }

    private boolean temMeia() {
        return idade < IDADE_ADULTA || idade >= IDADE_IDOSO;
    }

    public void imprimir() {
        System.out.println("Cliente: " + cliente);
        System.out.println("Ingressos: " + quantidade);
        System.out.println("Total: R$ " + total());
        System.out.println("---");
    }
}
