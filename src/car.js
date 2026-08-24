"use strict";
class Car {
    constructor(brand, model, year, engineNumber) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.engineNumber = engineNumber;
    }
    getEngineNumber() {
        return this.engineNumber;
    }
    printInfo() {
        console.log("Марка:", this.brand);
        console.log("Модель:", this.model);
        console.log("Рік:", this.year);
        console.log("Номер двигуна:", this.engineNumber);
        console.log("Опис:", this.getDescription());
        console.log("-------------------------");
    }
}
class BMW extends Car {
    constructor(model, year, engineNumber, type) {
        super("BMW", model, year, engineNumber);
        this.type = type;
    }
    getDescription() {
        return `BMW ${this.model}, тип кузова: ${this.type}`;
    }
}
class Toyota extends Car {
    constructor(model, year, engineNumber, fuelType) {
        super("Toyota", model, year, engineNumber);
        this.fuelType = fuelType;
    }
    getDescription() {
        return `Toyota ${this.model}, тип пального: ${this.fuelType}`;
    }
}
class Tesla extends Car {
    constructor(model, year, engineNumber, batteryCapacity) {
        super("Tesla", model, year, engineNumber);
        this.batteryCapacity = batteryCapacity;
    }
    getDescription() {
        return `Tesla ${this.model}, батарея: ${this.batteryCapacity} кВт·год`;
    }
}
const bmw = new BMW("X5", 2022, "BMW-12345", "SUV");
const toyota = new Toyota("Camry", 2021, "TOYOTA-54321", "Бензин");
const tesla = new Tesla("Model 3", 2023, "TESLA-98765", 75);
bmw.printInfo();
toyota.printInfo();
tesla.printInfo();
