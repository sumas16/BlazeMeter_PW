let car = {
    name: "BMW",
    color: "black",
    price: 8000000,
    type: "sedan"
}

car["type"] = "SUV";
car.wheels = 4;
delete car.price;
delete car["color"];

for (const t in car) {
    if (Object.prototype.hasOwnProperty.call(car, t)) {
        console.log(t + " " + car[t]);
    }
}