const prompt = require('prompt-sync')();
let i = 1;

do {
    if (i == 1) console.log("A. Cerdas");
    if (i == 2) console.log("B. Cerdas");
    if (i == 3) console.log("C. Cerdas");
    if (i == 4) console.log("D. Cerdas");
    i++;
} while (i <= 4);