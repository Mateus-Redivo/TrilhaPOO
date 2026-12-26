package model;

public class Sessao {
    Filme filme;
    Sala sala;
    String horario;

    public Sessao(Filme filme, Sala sala, String horario) {
        this.filme = filme;
        this.sala = sala;
        this.horario = horario;
    }

    public String vender(int idade, int quantidade) {
        if (!filme.podeAssistir(idade)) {
            return "Idade insuficiente";
        }
        // vender() só ocupa os lugares quando cabe, então basta perguntar
        if (!sala.vender(quantidade)) {
            return "Sala sem lugares";
        }
        return "Venda feita";
    }

    public String resumo() {
        return filme.titulo + " as " + horario + ": " + sala.lugaresLivres() + " lugar(es) livre(s)";
    }
}
