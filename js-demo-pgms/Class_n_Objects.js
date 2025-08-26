class Car{

    color;
    model;
    mileage;
    company;
    fuelType;
    wheels;

    constructor(color, model, mileage, company, fuelType, wheels){
        this.color = color;
        this.mileage = mileage;
        this.fuelType = fuelType;
        this.wheels = wheels;
        this.model = model;
        this.company = company;
    }

    startCar(){
        console.log(this.model + " started")
    }

    stopCar(){
        console.log(this.model +" " + this.company + " stopped" )
    }

    carDetails(){
        console.log(this.model + "  model")
        console.log(this.mileage + "  mileage")
        console.log(this.fuelType + "  fueltype")
        console.log(this.wheels + "  wheels")
        console.log(this.color + "  color")
        console.log(this.company + "  company")

    }
}

let car1 = new Car("red", "Maybach0", 10, "benz", "Petrol", 4 );



car1.startCar();

car1.stopCar();

car1.carDetails();