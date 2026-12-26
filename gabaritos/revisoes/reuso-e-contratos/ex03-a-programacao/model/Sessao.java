package model;

import java.util.Objects;

public abstract class Sessao {
    private String filme;
    private String horario;

    public Sessao(String filme, String horario) {
        this.filme = filme;
        this.horario = horario;
    }

    public abstract double preco();

    public abstract String tipo();

    public double precoNaQuarta() {
        if (this instanceof Promocional) {
            return ((Promocional) this).aplicarDesconto(preco());
        }
        return preco();
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Sessao)) {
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
        return horario + " " + filme + " (" + tipo() + ")";
    }
}
