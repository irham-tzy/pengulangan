const prompt = require('prompt-sync')();
let jumlah = 0;
let hasil = "";

for (let i = 2; i <= 10; i += 2) {
    jumlah += i;
    hasil += i;

    if (i < 10) {
        hasil += " + ";
    }
}

console.log(hasil + " = " + jumlah);