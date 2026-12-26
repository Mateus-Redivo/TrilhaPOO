package model;

public class SessaoEstreia extends Sessao {
    public SessaoEstreia(String filme, String horario) {
        super(filme, horario);
    }

    @Override
    public double preco() {
        return 40;
    }

    @Override
    public String tipo() {
        return "estreia";
    }
}
