var str1 = "hello";
var str2 = "";

for(let i=str1.length-1;i>=0;i--){
    str2+= str1[i];
}

console.log(str2)


let str3 = str1.split('').reverse().join('');
console.log(str3)