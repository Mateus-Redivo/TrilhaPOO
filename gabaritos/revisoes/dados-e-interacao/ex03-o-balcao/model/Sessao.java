package model;

import java.util.Objects;

public class Sessao {
    private String filme;
    private String horario;
    private int livres = 20;

    public Sessao(String filme, String horario) {
        this.filme = filme;
        this.horario = horario;
    }

    public boolean vender(int quantidade) {
        if (quantidade <= 0 || quantidade > livres) {
            return false;
        }
        livres = livres - quantidade;
        return true;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        Sessao outra = (Sessao) o;
        return Objects.equals(filme, outra.filme) && Objects.equals(horario, outra.horario);
    }

    @Override
    public int hashCode() {
        return Objects.hash(filme, horario);
    }

    @Override
    public String toString() {
        return filme + " " + horario + " (" + livres + " livres)";
    }
}
