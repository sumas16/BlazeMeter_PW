var a =[14, 56,7,82,99];

var smallest=999, largest = 0, slargest=0, ssmallest=999;

for(let i of a){
    if(i <smallest){
        ssmallest = smallest;
        smallest = i;
       
    }
    else if(i> smallest && i<ssmallest){
        ssmallest = i;
    }
}
console.log(ssmallest)


ssmallest = 999;
for( let i of a){
    if(i<smallest){
        smallest = i;
    }
}

for( let i of a){
    if(i<ssmallest && i!=smallest){
        ssmallest=i;
    }
}
console.log(ssmallest)