




export class Ejercito {
    #_nombre;
    #_tamano;
    #_comentario;
    #_peligros;
    #_variedadPeligros;
    constructor(nombre, tamano, comentario) {
        this.nombre = nombre;
        this.tamano = tamano;
        this.comentario = comentario;
        this.#_peligros = [];
        this.#_variedadPeligros = new Set();


    }
    set nombre(nombre) {
        if (typeof nombre !== 'string' || nombre.length < 10) {
            throw new Error('El nombre debe de ser un texto de al menos 10 caracteres');
        }
        else {
            this.#_nombre = nombre;
        }
    }
    get nombre() {
        return this.#_nombre;
    }
    set tamano(tamano) {
        if (typeof tamano !== 'number' || tamano > 100) {
            throw new Error('El tamaño debe de ser un número menor o igual a 100');
        }
        else {
            this.#_tamano = tamano;
        }
    }
    get tamano() {
        return this.#_tamano;
    }
    set comentario(comentario) {
        if (typeof comentario !== 'string' || comentario.length < 10 || comentario.length > 300) {
            throw new Error('El comentario debe de ser un texto de al menos 10 caracteres y no más de 300');
        }
        else {
            this.#_comentario = comentario;
        }
    }
    get comentario() {
        return this.#_comentario;
    }
}
