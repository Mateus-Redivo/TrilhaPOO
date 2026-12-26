package model;

import java.util.Objects;

public class Poltrona {
    private String fileira;
    private int numero;

    public Poltrona(String fileira, int numero) {
        this.fileira = fileira;
        this.numero = numero;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        Poltrona outra = (Poltrona) o;
        return numero == outra.numero && Objects.equals(fileira, outra.fileira);
    }

    @Override
    public int hashCode() {
        return Objects.hash(fileira, numero);
    }

    @Override
    public String toString() {
        return fileira + numero;
    }
}
