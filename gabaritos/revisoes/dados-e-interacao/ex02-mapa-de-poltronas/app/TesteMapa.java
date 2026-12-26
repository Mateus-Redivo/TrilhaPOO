package app;

import model.Mapa;
import model.Poltrona;
import model.Reserva;

public class TesteMapa {
    public static void main(String[] args) {
        Mapa mapa = new Mapa();
        System.out.println(mapa.reservar(new Reserva(new Poltrona("B", 4), "Ana")));
        System.out.println(mapa.reservar(new Reserva(new Poltrona("B", 5), "Caio")));
        System.out.println(mapa.reservar(new Reserva(new Poltrona("B", 4), "Duda")));

        System.out.println(mapa.liberar(new Poltrona("B", 4)));
        System.out.println(mapa.liberar(new Poltrona("C", 1)));

        System.out.println(mapa.reservar(new Reserva(new Poltrona("B", 4), "Duda")));
        mapa.listar();
    }
}
