
//this variable is created at global level. so its values gets changes wherever its updated.

a=5;

function demo() {
    a=9;
    console.log(a)
}

demo();
console.log(a)