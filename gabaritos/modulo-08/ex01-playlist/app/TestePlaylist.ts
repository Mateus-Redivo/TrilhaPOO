import { Musica } from "../model/Musica.ts";

const playlist: Musica[] = [
    new Musica("Musica 1", "Coldplay", 225),
    new Musica("Musica 2", "Adele", 250),
    new Musica("Musica 3", "Queen", 355),
    new Musica("Musica 4", "Beatles", 150),
];
playlist.push(new Musica("Musica 5", "Rihanna", 200));

console.log("--- Playlist ---");
for (const musica of playlist) {
    console.log(`${musica}`);
}

let total = 0;
for (const musica of playlist) {
    total += musica.duracaoSegundos;
}
console.log(`\nDuracao total: ${Musica.formatarDuracao(total)}`);
console.log(`Primeira: ${playlist[0]}`);
console.log(`Ultima: ${playlist.at(-1)}`);

// splice(posição, quantos): remove a música do meio
playlist.splice(2, 1);

console.log("\n--- Apos remover a musica do meio ---");
for (const musica of playlist) {
    console.log(`${musica}`);
}
