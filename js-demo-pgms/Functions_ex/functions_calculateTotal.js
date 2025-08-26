function calculateTotal(price, taxRate) {
    return price + (price * taxRate);
}

let total = calculateTotal(100, 0.08);
console.log("Total with tax:", total); // Output: Total with tax: 108



function calculateTotalandPrint(price, taxRate) {
    var total = price + (price * taxRate);
    console.log(total)
}

calculateTotalandPrint(100, 0.08);