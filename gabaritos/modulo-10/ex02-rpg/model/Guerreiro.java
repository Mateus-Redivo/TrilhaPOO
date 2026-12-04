package model;

public class Guerreiro extends Personagem {
    private String arma;
    private boolean armadura;

    public Guerreiro(String nome, int nivel, String arma, boolean armadura) {
        super(nome, "Guerreiro", nivel);
        this.arma = arma;
        this.armadura = armadura;
    }

    @Override
    public void usarHabilidade() {
        System.out.println("Golpe devastador!");
    }

    @Override
    public void atacar(double dano) {
        System.out.println("Guerreiro " + getNome() + " esta sendo atacado...");
        super.atacar(dano);
    }

    @Override
    public void exibirInfo() {
        super.exibirInfo();
        System.out.println("Arma: " + arma);
        System.out.println("Armadura: " + (armadura ? "Equipada" : "Nao equipada"));
    }

    public void defender() {
        setVida(getVida() - 10);
        System.out.println(getNome() + " esta defendendo!");
    }

    public void berrar() {
        System.out.println("O guerreiro esta berrando de raiva!");
    }

    // Getters e Setters
    public String getArma() {
        return arma;
    }

    public void setArma(String arma) {
        this.arma = arma;
    }

    public boolean isArmadura() {
        return armadura;
    }

    public void setArmadura(boolean armadura) {
        this.armadura = armadura;
    }
}
