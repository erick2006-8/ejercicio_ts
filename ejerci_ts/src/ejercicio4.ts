interface ICuentaBancaria {
    titular: string;
    saldo: number;

    depositar(monto: number): void;
    retirar(monto: number): void;
    mostrarSaldo(): void;
    calcularInteres(): number;
}

const INTERES_AHORROS = 0.05;
const INTERES_CORRIENTE = 0.02;
const INTERES_EMPRESARIAL = 0.08;

const MENSAJE_FONDOS = "Fondos insuficientes";

abstract class CuentaBancaria implements ICuentaBancaria {
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`Depósito realizado: $${monto}`);
    }

    retirar(monto: number): void {
        if (monto > this.saldo) {
            console.log(MENSAJE_FONDOS);
        } else {
            this.saldo -= monto;
            console.log(`Retiro realizado: $${monto}`);
        }
    }

    mostrarSaldo(): void {
        console.log(`Titular: ${this.titular}`);
        console.log(`Saldo actual: $${this.saldo}`);
    }

    abstract calcularInteres(): number;
}

class CuentaAhorros extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * INTERES_AHORROS;
    }
}

class CuentaCorriente extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * INTERES_CORRIENTE;
    }
}

class CuentaEmpresarial extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * INTERES_EMPRESARIAL;
    }
}

const cuenta1 = new CuentaAhorros("Manuel", 1000);
const cuenta2 = new CuentaCorriente("Maria", 2000);
const cuenta3 = new CuentaEmpresarial("Empresa YZ", 5000);

cuenta1.mostrarSaldo();
cuenta1.depositar(500);
cuenta1.retirar(300);
console.log(`Interés: $${cuenta1.calcularInteres()}`);

console.log("-------------------");

cuenta2.mostrarSaldo();
cuenta2.retirar(2500);
console.log(`Interés: $${cuenta2.calcularInteres()}`);

console.log("-------------------");

cuenta3.mostrarSaldo();
cuenta3.depositar(2000);
console.log(`Interés: $${cuenta3.calcularInteres()}`);