const prompt = require("prompt-sync")({ sigint: true });
let jumlahData = Number(prompt("Masukkan banyak nilai:"));
let total = 0;

for (let i = 1; i <= jumlahData; i++) {
    let nilai = Number(prompt("Masukkan nilai ke-" + i + ":"));
    total += nilai;
}

let rataRata = total / jumlahData;

console.log("Jumlah nilai = " + total);
console.log("Rata-rata = " + rataRata);