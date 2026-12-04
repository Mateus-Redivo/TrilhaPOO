package model;

// Classe base para construir formas geométricas
public abstract class Forma {
    protected String nome;
    protected String cor;

    // Construtor protegido para evitar instância direta
    protected Forma(String nome, String cor) {
        this.nome = nome;
        this.cor = cor;
    }

    // Métodos abstratos: a Forma genérica NÃO SABE calcular área nem perímetro.
    // Cada classe filha (Circulo, Retangulo...) é OBRIGADA a implementar os dois.
    public abstract double calcularArea();

    public abstract double calcularPerimetro();

    // Sobrecarga (revisão do módulo 03)
    public void pintar(String novaCor) {
        this.cor = novaCor;
        System.out.println(nome + " foi pintado(a) de " + novaCor);
    }

    public void pintar() {
        this.cor = "Branco";
        System.out.println(nome + " foi pintado(a) de Branco (cor padrao)");
    }

    // Método concreto que pode ser sobrescrito (revisão do módulo 11)
    public void exibirInfo() {
        System.out.println("=== Informacoes da Forma ===");
        System.out.println("Nome: " + nome);
        System.out.println("Cor: " + cor);
        System.out.println("Area: " + String.format("%.2f", calcularArea()));
        System.out.println("Perimetro: " + String.format("%.2f", calcularPerimetro()));
    }

    public String getNome() {
        return nome;
    }

    public String getCor() {
        return cor;
    }
}
