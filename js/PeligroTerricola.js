import { Peligro } from "./Peligro.js";

const CLASIFICACIONES = Object.freeze(['Tecnológico', 'Biológico', 'Sobrenatural', 'Otros']);
export class PeligroTerricola extends Peligro {
    #_vivo;
    #_clasifica;
    constructor(nombre, peligro, vivo, clasifica) {
        super(nombre, peligro);
        this.vivo = vivo;
        this.clasifica = clasifica;
    }
    set vivo(vivo) {
        if (typeof vivo !== 'boolean') {
            throw new Error('El valor de vivo debe ser un booleano');
        } else {
            this.#_vivo = vivo;
        }
    }
    get vivo() {
        return this.#_vivo;
    }
    set clasifica(clasifica) {
        if (typeof clasifica !== 'string') {
            throw new Error('El valor de clasifica debe ser una cadena de texto');
        } else if (!CLASIFICACIONES.includes(clasifica)) {
            throw new Error('La clasificación no es válida');
        } else {
            this.#_clasifica = clasifica;
        }
    }
    get clasifica() {
        return this.#_clasifica;
    }
    toString() {
        return super.toString() + "\n" +
            "Vivo: " + (this.vivo ? 'Sí' : 'No') +
            "\n" + "Clasificación: " + this.clasifica;
    }
    set nombre(nombre) {
        if (typeof nombre !== 'string' || nombre.length < 6) {
            throw new Error('El nombre debe de ser un texto de al menos 6 caracteres');
        }
        else {
            super.nombre = nombre;
        }
    }
    get nombre() {
        return super.nombre;
    }
}