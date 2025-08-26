for (let i = 1; i <= 5;i++ ) {
    console.log("Number:", i);
}


const readlineSync = require("readline-sync");

const name = readlineSync.question("What's your name? ");
console.log(`Hello, ${name}!`);


let input;

while (input !== "yes") {
  input = readlineSync.question("Type 'yes' to continue:");
}
console.log("Thanks!");


do {
  input = readlineSync.question("Type 'yes' to continue:");
} while (input !== "yes") ;
console.log("Thanks!");