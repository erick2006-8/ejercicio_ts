interface IVehiculo {
    marca: string;
    modelo: string;
    año: number;

    encender(): void;
    mover(): void;
}

const MENSAJE_AUTO = "El auto se mueve por la carretera";
const MENSAJE_MOTO = "La moto avanza rápidamente";
const MENSAJE_CAMION = "El camión transporta carga pesada";

abstract class Vehiculo implements IVehiculo {
    marca: string;
    modelo: string;
    año: number;

    constructor(marca: string, modelo: string, año: number) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    encender(): void {
        console.log(`${this.marca} ${this.modelo} ha sido encendido`);
    }

    abstract mover(): void;
}

class Auto extends Vehiculo {
    mover(): void {
        console.log(MENSAJE_AUTO);
    }
}

class Moto extends Vehiculo {
    mover(): void {
        console.log(MENSAJE_MOTO);
    }
}

class Camion extends Vehiculo {
    mover(): void {
        console.log(MENSAJE_CAMION);
    }
}

const auto1 = new Auto("Aveo", "Family", 2012);
const moto1 = new Moto("Yamaha", "R6", 2021);
const camion1 = new Camion("Chevrolet", "FH", 2020);

auto1.encender();
auto1.mover();

moto1.encender();
moto1.mover();

camion1.encender();
camion1.mover();