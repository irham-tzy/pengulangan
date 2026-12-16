const prompt = require('prompt-sync')();

let jumlah = Number(prompt("Masukkan jumlah perkalian: "));

for (let i = 1; i <= jumlah; i++) {
    let hasil = "";

    for (let j = 1; j <= 2; j++) {
        hasil += j + " x " + i + " = " + (j * i) + "\t";
    }

    console.log(hasil);
}