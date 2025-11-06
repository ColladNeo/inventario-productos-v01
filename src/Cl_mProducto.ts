export interface iProducto {
 nombre: string;
 precio: number;

}

export default class Cl_mProducto {
    _nombre: string = "";
    _precio: number = 0;
constructor({
        nombre = "",
        precio = 0
    }: {
        nombre?: string;
        precio?: number;
    } = {}) {
        // Usar el setter para normalizar (trim + upper)
        this.nombre = nombre;
        this._precio = precio;
    }

set nombre(nombre: string) {
    this._nombre = nombre.trim().toUpperCase();
}
get nombre(){
    return this._nombre;
}

set precio(precio: number) {
    this._precio = precio;
}

get precio(): number {
    return this._precio;
}

error(): string | false {
        // Nombre vacío -> error
        if (!this._nombre || this._nombre.trim() === "")
            return "El nombre del producto no puede estar vacío.";
        // Precio no numérico o menor/igual que cero -> error
        if (isNaN(this._precio) || this._precio <= 0)
            return `El precio del producto "${this.nombre}" no es válido.`;
        return false;
    }

    // Serializar a la interfaz pública
    toJSON(): iProducto {
        return { nombre: this.nombre, precio: this.precio };
    }
}
