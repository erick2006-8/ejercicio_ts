interface ICurso {
    titulo: string;
    instructor: string;
    duracion: number;

    mostrarCurso(): void;
}

interface IAcceso {
    obtenerAcceso(): void;
}

const MENSAJE_GRATIS = "Acceso gratuito para todos los usuarios";
const MENSAJE_PAGO = "Acceso disponible después del pago";
const MENSAJE_PREMIUM = "Acceso premium con contenido exclusivo";

const PRECIO_GRATIS = 0;

class Curso implements ICurso {
    titulo: string;
    instructor: string;
    duracion: number;

    constructor(titulo: string, instructor: string, duracion: number) {
        this.titulo = titulo;
        this.instructor = instructor;
        this.duracion = duracion;
    }

    mostrarCurso(): void {
        console.log(`Título: ${this.titulo}`);
        console.log(`Instructor: ${this.instructor}`);
        console.log(`Duración: ${this.duracion} horas`);
    }
}

class CursoGratis extends Curso implements IAcceso {
    precio: number;

    constructor(titulo: string, instructor: string, duracion: number) {
        super(titulo, instructor, duracion);
        this.precio = PRECIO_GRATIS;
    }

    obtenerAcceso(): void {
        console.log(MENSAJE_GRATIS);
    }
}

class CursoPago extends Curso implements IAcceso {
    precio: number;

    constructor(
        titulo: string,
        instructor: string,
        duracion: number,
        precio: number
    ) {
        super(titulo, instructor, duracion);
        this.precio = precio;
    }

    obtenerAcceso(): void {
        console.log(MENSAJE_PAGO);
    }
}

class CursoPremium extends Curso implements IAcceso {
    precio: number;

    constructor(
        titulo: string,
        instructor: string,
        duracion: number,
        precio: number
    ) {
        super(titulo, instructor, duracion);
        this.precio = precio;
    }

    obtenerAcceso(): void {
        console.log(MENSAJE_PREMIUM);
    }
}

const curso1 = new CursoGratis(
    "HTML Básico",
    "Juan Pérez",
    10
);

const curso2 = new CursoPago(
    "JavaScript Avanzado",
    "María López",
    20,
    50
);

const curso3 = new CursoPremium(
    "TypeScript Profesional",
    "Carlos Ruiz",
    30,
    120
);

curso1.mostrarCurso();
console.log("Precio: Gratis");
curso1.obtenerAcceso();

curso2.mostrarCurso();
console.log(`Precio: $${curso2.precio}`);
curso2.obtenerAcceso();

curso3.mostrarCurso();
console.log(`Precio: $${curso3.precio}`);
curso3.obtenerAcceso();