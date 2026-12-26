package model;

import java.util.ArrayList;
import java.util.List;

public class Mapa {
    private List<Reserva> reservas = new ArrayList<>();

    public boolean reservar(Reserva reserva) {
        if (reservas.contains(reserva)) {
            return false;
        }
        reservas.add(reserva);
        return true;
    }

    public boolean liberar(Poltrona poltrona) {
        for (Reserva reserva : reservas) {
            if (reserva.getPoltrona().equals(poltrona)) {
                reservas.remove(reserva);
                // Sai logo depois de remover: continuar o laço daria erro
                return true;
            }
        }
        return false;
    }

    public void listar() {
        for (Reserva reserva : reservas) {
            System.out.println(reserva.getPoltrona() + " - " + reserva.getNome());
        }
    }
}
