//palindrome


var str1 = "helleh";
var j =str1.length-1;
var flag = true;
for(let i=0;i<str1.length;i++){
   if(str1[i]!=str1[j]){
       flag = false;
       break;
   } 
   j--;
}

console.log(flag)