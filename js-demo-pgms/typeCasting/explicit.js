var num= "25", dec=36.8;

console.log(Number(num)+11); //36

console.log(Number(dec)+11); //47.8

console.log(parseInt(num)+11); //36

console.log(parseInt(dec)+11); //47

console.log(parseFloat(dec)+11); //47.8

console.log(parseInt("dfv")); //NaN

console.log(String(dec)+num); //36.825

console.log(dec.toString() +num); //36.825

console.log(true + " " + Number(true)) // true 1

console.log(String(false)+" is string now") //false is string now

console.log(true +" is boolean now") //true is boolean now

var d = new Date();
console.log(d); //2025-07-15T10:12:44.717Z

console.log(String(d)+" is String now") //Tue Jul 15 2025 15:41:09 GMT+0530 (India Standard Time) is String now