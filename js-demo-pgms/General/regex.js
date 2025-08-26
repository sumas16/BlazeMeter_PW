const regex = /(.).*\1/i ; // case insenstive

const reg = new RegExp("hello", "i");



flag = regex.test("you are testing")
    if(flag ==true){
    console.log(" its repeating")
} else{
    console.log("its an isogram")
}

const emailRegex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
//console.log(emailRegex.test("user@example.com")); // true


const regex1 = /[0-9]/;
let arr =[];

let str1= "Hi This is day 5 of sessions. we have 2 weekends";

for(let i=0;i<str1.length;i++){
    if(regex1.test(str1[i])){
        arr.push(str1[i])
    }
}

console.log(arr)



