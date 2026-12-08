import { Animal } from "./Animal.ts";

export class Cachorro extends Animal {
    override som(): string {
        return "Au au!";
    }
}
