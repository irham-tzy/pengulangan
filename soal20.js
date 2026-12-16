const prompt = require("prompt-sync")({ sigint: true });
let jumlah = Number(prompt("Masukkan jumlah perkalian:"));

for (let i = 1; i <= jumlah; i++) {
    let hasil = "";

    for (let j = 1; j <= jumlah; j++) {
        hasil += (i * j) + "\t";
    }

    console.log(hasil);
}