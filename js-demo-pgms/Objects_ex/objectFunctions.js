let car = {
    name: "BMW",
    color: "black",
    price: 8000000,
    type: "sedan",

    startCar : function(){
        console.log("car started " + this.name)
    }
}

car.startCar(); // output ------------ car started BMW

for (const t in car) {
    if (Object.prototype.hasOwnProperty.call(car, t)) {
        console.log(t + " " + car[t]);
    }
}

/* output -----------------
name BMW
color black
price 8000000
type sedan
startCar function(){
        console.log("car started " + this.name)
    }

    */