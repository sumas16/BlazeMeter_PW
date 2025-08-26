//vowel count

var str1 = "hello";
var count = str1.match(/[aeiou]/gi)

console.log(count.length);

var us=0;

for(let i=0;i<str1.length;i++){
    if(str1[i]=='a'|| str1[i]=='e'||str1[i]=='i'||str1[i]=='o'||str1[i]=='u'){
        us++;
    }
}
console.log(us);


var u=0;

for(let i=0;i<str1.length;i++){
    if(str1.charAt(i)=='a'|| str1.charAt(i)=='e'||str1.charAt(i)=='i'||str1.charAt(i)=='o'||str1.charAt(i)=='u'){
        u++;
    }
}
console.log(u);