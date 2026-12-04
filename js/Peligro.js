export class Peligro {
    #_nombre;
    #_peligroMaximo;
    set nombre(nombre) {
        if (typeof nombre !== 'string' || nombre.length < 5) {
            throw new Error('El nombre debe de ser un texto de al menos 5 caracteres');
        } else {
            this.#_nombre = nombre;
        }
    }
    get nombre() {
        return this.#_nombre;
    }
    set peligroMaximo(peligro) {
        if (typeof peligro !== 'number' || peligro % 1 !== 0 || peligro < 1 || peligro > 10) {
            throw new Error('El peligro máximo debe de ser un numero entero entre 1 y 10');

        } else {
            this.#_peligroMaximo = peligro;
        }
    }
    get peligroMaximo() {
        return this.#_peligroMaximo;
    }
    constructor(nombre, peligro) {
        this.peligroMaximo = peligro
        this.nombre = nombre
    }
    toString() {
        let nivel = '';
        if (this.peligroMaximo <= 3) {
            nivel = "Poco peligroso";
        }
        else if (this.peligroMaximo >= 4 && this.peligroMaximo <= 6) {
            nivel = 'Peligroso'
        }
        else if (this.peligroMaximo >= 7 && this.peligroMaximo <= 8) {
            nivel = 'Muy peligroso'
        }
        else if (this.peligroMaximo >= 9 && this.peligroMaximo <= 10) {
            nivel = 'Extremadamente peligroso'
        }
        return 'Nombre: ' + this.nombre + '\n' + 'Peligro máximo: ' + this.peligroMaximo + '\n' + 'Nivel: ' + nivel;
    }
}