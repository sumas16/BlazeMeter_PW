var a = 5; // can change value of a anytime in the program

a=9;
console.log(a)

const b=8;
//b=89; // this will throw an error as changing value of const variable is not allowed. TypeError: Assignment to constant variable


console.log(b)

// let is used within the block. 
// outside the block it will not have a reference and hence will throw an error
{
    let b = 'inside';
    let c= 'new'
    console.log(b + " " +c)
}

console.log(b)

//console.log(c)  // throws an error ReferenceError: c is not defined