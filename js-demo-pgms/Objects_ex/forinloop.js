let car = {
    name: "BMW",
    color: "black",
    price: 8000000,
    type: "sedan"
}

for (const t in car) {
    if (Object.prototype.hasOwnProperty.call(car, t)) {
        console.log(car[t]);
        console.log(car.t); // this gives undefined
    }
}