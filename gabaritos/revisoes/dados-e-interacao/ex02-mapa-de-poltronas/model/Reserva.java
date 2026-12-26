package model;

import java.util.Objects;

public class Reserva {
    private Poltrona poltrona;
    private String nome;

    public Reserva(Poltrona poltrona, String nome) {
        this.poltrona = poltrona;
        this.nome = nome;
    }

    public Poltrona getPoltrona() {
        return poltrona;
    }

    public String getNome() {
        return nome;
    }

    // O nome fica de fora: a vaga disputada é a poltrona
    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        Reserva outra = (Reserva) o;
        return Objects.equals(poltrona, outra.poltrona);
    }

    @Override
    public int hashCode() {
        return Objects.hash(poltrona);
    }
}
