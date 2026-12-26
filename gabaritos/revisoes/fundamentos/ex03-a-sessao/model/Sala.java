package model;

public class Sala {
    int capacidade;
    int ocupados;

    public Sala(int capacidade) {
        this.capacidade = capacidade;
    }

    public int lugaresLivres() {
        return capacidade - ocupados;
    }

    public boolean vender(int quantidade) {
        if (quantidade <= 0 || quantidade > lugaresLivres()) {
            return false;
        }
        ocupados = ocupados + quantidade;
        return true;
    }
}
