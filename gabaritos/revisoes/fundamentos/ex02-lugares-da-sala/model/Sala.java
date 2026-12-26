package model;

public class Sala {
    int numero;
    int capacidade;
    int ocupados;

    public Sala(int numero, int capacidade) {
        this.numero = numero;
        this.capacidade = capacidade;
        this.ocupados = 0;
    }

    public int lugaresLivres() {
        return capacidade - ocupados;
    }

    // Devolve false sem mudar nada quando o pedido não cabe na sala
    public boolean vender(int quantidade) {
        if (quantidade <= 0 || quantidade > lugaresLivres()) {
            return false;
        }
        ocupados = ocupados + quantidade;
        return true;
    }

    public boolean cancelar(int quantidade) {
        if (quantidade <= 0 || quantidade > ocupados) {
            return false;
        }
        ocupados = ocupados - quantidade;
        return true;
    }
}
