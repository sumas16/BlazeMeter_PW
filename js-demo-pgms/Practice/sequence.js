/**
 * @param {string} tiles
 * @return {number}
 */

output = [];
var numTilePossibilities = function() {
    var tiles = "ABCA"
    var a = [], count =0;
    
   for( let i =0;i<tiles.length; i++){
    a[i] = tiles.charAt(i)
   }


        iterations(a.length, a);
   
//output =  removeDuplicates(a)
//output= removeDuplicates(b)
   
    console.log(output)
};

var removeDuplicates = function(arr){
        for(let j=0;j<arr.length;j++){
            if(!output.includes(arr[j])){
                output.push(arr[j])
            }
        }

   return output;
}


include = function(output, a){
    var b =[];
   for( let i=0;i< a.length;i++){
    for(let j=0; j<output.length;j++){
        if(!b.includes(a[i]+output[j])){
            b.push(a[i]+output[j]);
        }
    }
}
return b;
}

iterations = function ( i, a){
    for(let j=0;j<=i;j++){
        if(j==0){
            if(!output.includes(a[j]))
                output.push(a[j])
        } else {
            output.push(include(output, a))
        }
        
    }
}

numTilePossibilities();