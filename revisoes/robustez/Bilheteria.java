public class Bilheteria {
    public static void main(String[] args) {
        String n1 = "Ana";
        int i1 = 25;
        int q1 = 2;
        double t1 = q1 * 30.0;
        if (i1 < 18 || i1 >= 60) {
            t1 = t1 * 0.5;
        }
        if (q1 >= 4) {
            t1 = t1 - 10;
        }
        System.out.println("Cliente: " + n1);
        System.out.println("Ingressos: " + q1);
        System.out.println("Total: R$ " + t1);
        System.out.println("---");

        String n2 = "Bia";
        int i2 = 16;
        int q2 = 4;
        double t2 = q2 * 30.0;
        if (i2 < 18 || i2 >= 60) {
            t2 = t2 * 0.5;
        }
        if (q2 >= 4) {
            t2 = t2 - 10;
        }
        System.out.println("Cliente: " + n2);
        System.out.println("Ingressos: " + q2);
        System.out.println("Total: R$ " + t2);
        System.out.println("---");

        String n3 = "Caio";
        int i3 = 70;
        int q3 = 1;
        double t3 = q3 * 30.0;
        if (i3 < 18 || i3 >= 60) {
            t3 = t3 * 0.5;
        }
        if (q3 >= 4) {
            t3 = t3 - 10;
        }
        System.out.println("Cliente: " + n3);
        System.out.println("Ingressos: " + q3);
        System.out.println("Total: R$ " + t3);
        System.out.println("---");

        double x = t1 + t2 + t3;
        System.out.println("Arrecadado: R$ " + x);
    }
}
