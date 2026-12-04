package model;

public interface Reproduzivel {
    int VOLUME_MAXIMO = 100; // Implicitamente public static final

    void tocar();
    void pausar();
}
