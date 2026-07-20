class Vehicle {

    brand: string;
    model: string;
    year: number;

    constructor(
        brand: string,
        model: string,
        year: number
    ) {

        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    getDetails() {

        console.log(`Brand : ${this.brand}`);
        console.log(`Model : ${this.model}`);
        console.log(`Year : ${this.year}`);
    }

}

class Car extends Vehicle {

    numOfDoors: number;
    fuelType: string;
    type: string;

    constructor(
        brand: string,
        model: string,
        year: number,
        numOfDoors: number,
        fuelType: string,
        type: string
    ) {

        super(brand, model, year);

        this.numOfDoors = numOfDoors;
        this.fuelType = fuelType;
        this.type = type;
    }

    override getDetails() {

        super.getDetails();

        console.log(`Doors : ${this.numOfDoors}`);
        console.log(`Fuel : ${this.fuelType}`);
        console.log(`Type : ${this.type}`);
    }

}

class Bike extends Vehicle {

    type: string;
    fuelType: string;

    constructor(
        brand: string,
        model: string,
        year: number,
        type: string,
        fuelType: string
    ) {

        super(brand, model, year);

        this.type = type;
        this.fuelType = fuelType;
    }

    override getDetails() {

        super.getDetails();

        console.log(`Type : ${this.type}`);
        console.log(`Fuel : ${this.fuelType}`);
    }

}

let car = new Car(
    "Toyota",
    "Fortuner",
    2024,
    4,
    "Diesel",
    "SUV"
);

let bike = new Bike(
    "Yamaha",
    "R15",
    2023,
    "Sports",
    "Petrol"
);

console.log("Car Details");
car.getDetails();

console.log("------------------");

console.log("Bike Details");
bike.getDetails();