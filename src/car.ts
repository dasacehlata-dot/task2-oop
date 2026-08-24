abstract class Car {
    public brand: string;
    public model: string;

    protected year: number;

    private engineNumber: string;

    constructor(
        brand: string,
        model: string,
        year: number,
        engineNumber: string
    ) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.engineNumber = engineNumber;
    }

    public getEngineNumber(): string {
        return this.engineNumber;
    }

    public abstract getDescription(): string;

    public printInfo(): void {
        console.log("Марка:", this.brand);
        console.log("Модель:", this.model);
        console.log("Рік:", this.year);
        console.log("Номер двигуна:", this.engineNumber);
        console.log("Опис:", this.getDescription());
        console.log("-------------------------");
    }
}

class BMW extends Car {
    private type: string;

    constructor(
        model: string,
        year: number,
        engineNumber: string,
        type: string
    ) {
        super("BMW", model, year, engineNumber);
        this.type = type;
    }

    public getDescription(): string {
        return `BMW ${this.model}, тип кузова: ${this.type}`;
    }
}

class Toyota extends Car {
    private fuelType: string;

    constructor(
        model: string,
        year: number,
        engineNumber: string,
        fuelType: string
    ) {
        super("Toyota", model, year, engineNumber);
        this.fuelType = fuelType;
    }

    public getDescription(): string {
        return `Toyota ${this.model}, тип пального: ${this.fuelType}`;
    }
}

class Tesla extends Car {
    private batteryCapacity: number;

    constructor(
        model: string,
        year: number,
        engineNumber: string,
        batteryCapacity: number
    ) {
        super("Tesla", model, year, engineNumber);
        this.batteryCapacity = batteryCapacity;
    }

    public getDescription(): string {
        return `Tesla ${this.model}, батарея: ${this.batteryCapacity} кВт·год`;
    }
}

const bmw = new BMW(
    "X5",
    2022,
    "BMW-12345",
    "SUV"
);

const toyota = new Toyota(
    "Camry",
    2021,
    "TOYOTA-54321",
    "Бензин"
);

const tesla = new Tesla(
    "Model 3",
    2023,
    "TESLA-98765",
    75
);

bmw.printInfo();
toyota.printInfo();
tesla.printInfo();