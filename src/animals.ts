// ==========================================
// ЗАВДАННЯ 3
// Інтерфейс поведінки тварини
// ==========================================

interface Animal {
    name: string;
    age?: number;

    move(): void;
}


// ==========================================
// CAT
// ==========================================

class Cat implements Animal {
    public name: string;
    public age?: number;
    public color: string;

    constructor(
        name: string,
        color: string,
        age?: number
    ) {
        this.name = name;
        this.color = color;
        this.age = age;
    }

    public move(): void {
        console.log(`${this.name} ходить на лапах.`);
    }
}


// ==========================================
// BIRD
// ==========================================

class Bird implements Animal {
    public name: string;
    public age?: number;
    public wingspan: number;

    constructor(
        name: string,
        wingspan: number,
        age?: number
    ) {
        this.name = name;
        this.wingspan = wingspan;
        this.age = age;
    }

    public move(): void {
        console.log(
            `${this.name} літає. Розмах крил: ${this.wingspan} см.`
        );
    }
}


// ==========================================
// FISH
// ==========================================

class Fish implements Animal {
    public name: string;
    public age?: number;
    public waterType: "fresh" | "salt";

    constructor(
        name: string,
        waterType: "fresh" | "salt",
        age?: number
    ) {
        this.name = name;
        this.waterType = waterType;
        this.age = age;
    }

    public move(): void {
        console.log(
            `${this.name} плаває у ${this.waterType === "fresh"
                ? "прісній"
                : "солоній"
            } воді.`
        );
    }
}


// ==========================================
// СТВОРЕННЯ ТВАРИН
// ==========================================

const cat = new Cat(
    "Мурка",
    "біла",
    3
);

const bird = new Bird(
    "Кеша",
    25,
    2
);

const fish = new Fish(
    "Немо",
    "salt"
);


// ==========================================
// ВИКОРИСТАННЯ
// ==========================================

cat.move();
bird.move();
fish.move();

console.log("Кіт:", cat);
console.log("Птах:", bird);
console.log("Риба:", fish);