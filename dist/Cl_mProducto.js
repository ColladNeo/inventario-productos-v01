export default class Cl_mProducto {
    constructor({ nombre = "", precio = 0 } = {}) {
        this._nombre = "";
        this._precio = 0;
        // Usar el setter para normalizar (trim + upper)
        this.nombre = nombre;
        this._precio = precio;
    }
    set nombre(nombre) {
        this._nombre = nombre.trim().toUpperCase();
    }
    get nombre() {
        return this._nombre;
    }
    set precio(precio) {
        this._precio = precio;
    }
    get precio() {
        return this._precio;
    }
    error() {
        // Nombre vacío -> error
        if (!this._nombre || this._nombre.trim() === "")
            return "El nombre del producto no puede estar vacío.";
        // Precio no numérico o menor/igual que cero -> error
        if (isNaN(this._precio) || this._precio <= 0)
            return `El precio del producto "${this.nombre}" no es válido.`;
        return false;
    }
    // Serializar a la interfaz pública
    toJSON() {
        return { nombre: this.nombre, precio: this.precio };
    }
}
