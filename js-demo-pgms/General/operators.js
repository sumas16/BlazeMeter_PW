var a = 9, b=4;

//Arithmetic operators
console.log(a+b) // 9+4 =13
console.log(a-b) // 9-4= 5
console.log(a*b) // 9 multiply 4 =36
console.log(a/b) // 9 divided by 4 = 2.25
console.log(a%b) // remainder when 9 is divided by 4 is 1
console.log(a**b) // 9 to the power of 4 is 6561


// Increment and decrement
a++ // increment a by 1
console.log(a) // print a

console.log(++a) // increment a by 1 and then print
b-- // subtract 1 from b
console.log(b) // print b

console.log(--b) // decrement b by 1 and then print


// Assignment operator

b+= 3
console.log(b) // add 3 to b and assign the value to b
//similarly other actions like += -= *= /= %= 

b-= 3
console.log(b) 

b*= 3
console.log(b) 

b/= 3
console.log(b) 

b%= 3
console.log(b) 

//Logical operators
console.log(a + " "+ b)
console.log( a>b && b<a) // 11>2 && 11<2 is true
console.log( a>b && a<b) // 11>2 && 11<2 is false
console.log(!(a<b)) // not of (11<2 is false) is true

// Comparison operator

console.log(a==b) // compare if a is equal to b and return true or false
console.log(a<=b) // less than or equal to
console.log(a>=b) // greater than or equal to
console.log(a<b) // 11<2
console.log(a>b) // 11>2
console.log(a!=b) // 11  not equal to 2
console.log(a==='we') // 11 equal to 2 and is of same type
console.log('we'!=='we') // 11 is not equal to 2 and is also not of same type

var c = (a>b)? a:b; // if a > b then assign a to c else assign b to c

console.log(c)