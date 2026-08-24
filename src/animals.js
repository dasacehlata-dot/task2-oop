"use strict";
// ==========================================
// ЗАВДАННЯ 3
// Інтерфейс поведінки тварини
// ==========================================
// ==========================================
// CAT
// ==========================================
class Cat {
    constructor(name, color, age) {
        this.name = name;
        this.color = color;
        this.age = age;
    }
    move() {
        console.log(`${this.name} ходить на лапах.`);
    }
}
// ==========================================
// BIRD
// ==========================================
class Bird {
    constructor(name, wingspan, age) {
        this.name = name;
        this.wingspan = wingspan;
        this.age = age;
    }
    move() {
        console.log(`${this.name} літає. Розмах крил: ${this.wingspan} см.`);
    }
}
// ==========================================
// FISH
// ==========================================
class Fish {
    constructor(name, waterType, age) {
        this.name = name;
        this.waterType = waterType;
        this.age = age;
    }
    move() {
        console.log(`${this.name} плаває у ${this.waterType === "fresh"
            ? "прісній"
            : "солоній"} воді.`);
    }
}
// ==========================================
// СТВОРЕННЯ ТВАРИН
// ==========================================
const cat = new Cat("Мурка", "біла", 3);
const bird = new Bird("Кеша", 25, 2);
const fish = new Fish("Немо", "salt");
// ==========================================
// ВИКОРИСТАННЯ
// ==========================================
cat.move();
bird.move();
fish.move();
console.log("Кіт:", cat);
console.log("Птах:", bird);
console.log("Риба:", fish);
