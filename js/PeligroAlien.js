import { Peligro } from './Peligro.js';
const TIPOS_ALIEN = Object.freeze(['grises', 'nórdicos', 'reptilianos', 'insectoides',
    'hombrecillos verdes', 'annunaki', 'xenomorfos', 'asogianos', 'otros']);
export class PeligroAlien extends Peligro {
    #_ruidoPropio;
    #_tipo;
    constructor(nombre, peligro, tipo, ruidoPropio) {
        super(nombre, peligro);
        this.ruidoPropio = ruidoPropio;
        this.tipo = tipo;
    }
    set ruidoPropio(ruidoPropio) {
        if (typeof ruidoPropio !== 'string') {
            throw new Error('El ruido propio debe ser una cadena de texto');
        } else {
            this.#_ruidoPropio = ruidoPropio;
        }
    }
    get ruidoPropio() {
        return this.#_ruidoPropio;
    }
    set tipo(tipo) {
        if (!TIPOS_ALIEN.includes(tipo)) {
            throw new Error(`El tipo de alien debe ser uno de los siguientes: ${TIPOS_ALIEN.join(', ')}`);
        }
        else {
            this.#_tipo = tipo;
        }
    }
    get tipo() {
        return this.#_tipo;
    }
    quejio() {
        const ruidos = ['Grrrr', 'Bip bip', 'Aaaaaah', 'Ñiiii', 'Uuuuu'];

        if (Math.random() < 0.5) {
            return this.ruidoPropio;
        }
        else {
            return ruidos[Math.floor(Math.random() * ruidos.length)];
        }
    }
    toString() {
        return super.toString() + "\n" + "Tipo: " + this.tipo + ", Ruido propio: " + this.ruidoPropio + ", Quejio: " + this.quejio();
    }
}