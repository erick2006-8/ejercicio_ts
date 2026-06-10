interface IEmpleado {
    nombre: string;
    salarioBase: number;

    mostrarInformacion(): void;
    calcularSalario(): number;
}

const BONO_DESARROLLADOR = 500;
const BONO_DISEÑADOR = 300;
const BONO_GERENTE = 1000;

abstract class Empleado implements IEmpleado {
    nombre: string;
    salarioBase: number;

    constructor(nombre: string, salarioBase: number) {
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    mostrarInformacion(): void {
        console.log(`Empleado: ${this.nombre}`);
        console.log(`Salario Base: $${this.salarioBase}`);
    }

    abstract calcularSalario(): number;
}

class Desarrollador extends Empleado {
    calcularSalario(): number {
        return this.salarioBase + BONO_DESARROLLADOR;
    }
}

class Diseñador extends Empleado {
    calcularSalario(): number {
        return this.salarioBase + BONO_DISEÑADOR;
    }
}

class Gerente extends Empleado {
    calcularSalario(): number {
        return this.salarioBase + BONO_GERENTE;
    }
}

const emp1 = new Desarrollador("Juan", 1200);
const emp2 = new Diseñador("Maria", 1000);
const emp3 = new Gerente("Marco", 2000);

const empleados: Empleado[] = [emp1, emp2, emp3];

for (const empleado of empleados) {
    empleado.mostrarInformacion();

    console.log(
        `Salario Total: $${empleado.calcularSalario()}`
    );
}