interface IAnimal {
    nombre: string;
    edad: number;

    comer(): void;
    hacerSonido(): void;
}

const SONIDO_PERRO = "El perro dice: Guau Guau";
const SONIDO_GATO = "El gato dice: Miau";
const SONIDO_LEON = "El león ruge: Roooar";
const SONIDO_ELEFANTE = "El elefante hace: Prrrr";

abstract class Animal implements IAnimal {
    nombre: string;
    edad: number;

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    comer(): void {
        console.log(`${this.nombre} está comiendo`);
    }

    abstract hacerSonido(): void;
}

class Perro extends Animal {
    hacerSonido(): void {
        console.log(SONIDO_PERRO);
    }
}

class Gato extends Animal {
    hacerSonido(): void {
        console.log(SONIDO_GATO);
    }
}

class Leon extends Animal {
    hacerSonido(): void {
        console.log(SONIDO_LEON);
    }
}

class Elefante extends Animal {
    hacerSonido(): void {
        console.log(SONIDO_ELEFANTE);
    }
}

const perro1 = new Perro("Max", 3);
const gato1 = new Gato("Michi", 2);
const leon1 = new Leon("Simba", 5);
const elefante1 = new Elefante("Dumbo", 10);

const animales: Animal[] = [
    perro1,
    gato1,
    leon1,
    elefante1
];

for (const animal of animales) {
    console.log(`Nombre: ${animal.nombre}`);
    console.log(`Edad: ${animal.edad} años`);

    animal.comer();
    animal.hacerSonido();

    console.log("-------------------");
}