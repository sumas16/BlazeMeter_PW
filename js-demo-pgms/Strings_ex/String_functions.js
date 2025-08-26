
var a = " Hi! Lets check the STRING functions";
var b = " and some more"; 

console.log(a.charAt(3)) //!
console.log(a.concat(" text is added")) // Hi! Lets check the STRING functions text is added
console.log(a.concat(b)) // Hi! Lets check the STRING functions and some more
console.log(a.replace("check", "go over")) // Hi! Lets go over the STRING functions
console.log(a.substring(4,9)) // Lets
console.log(a.slice(9)) //check the STRING functions
console.log(a.toLowerCase()) //hi! lets check the string functions
console.log(a.toUpperCase()) // HI! LETS CHECK THE STRING FUNCTIONS
console.log(a.split(" ")) //[ '', 'Hi!', 'Lets', 'check', 'the', 'STRING', 'functions' ]
console.log(b.trim()) // and some more (no leading and trailing spaces)
