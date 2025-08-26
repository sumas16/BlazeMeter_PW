let car = {
    name: "BMW",
    color: "black",
    price: 8000000,
    type: "sedan"
}

console.log(car.name)

console.log(car["price"]) 


for(let key in car){
    console.log(key + " : " + car[key])
}