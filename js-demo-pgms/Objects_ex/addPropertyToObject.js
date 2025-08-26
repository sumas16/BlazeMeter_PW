let car = {
    name: "BMW",
    color: "black",
    price: 8000000,
    type: "sedan"
}

car["mileage"] = 10.5;
car.wheels = 6;

for (const t in car) {
    if (Object.prototype.hasOwnProperty.call(car, t)) {
        console.log(t + " " + car[t]);
    }
}