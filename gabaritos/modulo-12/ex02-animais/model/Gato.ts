import { Animal } from "./Animal.ts";

export class Gato extends Animal {
    override som(): string {
        return "Miau!";
    }
}
