function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return number + " is even.";
    } else {
        return number + " is odd.";
    }
}

let result = checkEvenOdd(7);
console.log(result); // Output: 7 is odd.
