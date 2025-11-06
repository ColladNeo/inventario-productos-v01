export default class Cl_mInventario {
    constructor() {
        this.producto = [];
    }
    agregarProducto({ producto, callback }) {
        //Validar nombre repetido
        const nombreRepetido = this.producto.find((p) => p.nombre.toLowerCase() === producto.nombre.toLowerCase());
        if (nombreRepetido) {
            callback(`El producto "${producto.nombre}" ya esta registrado.`);
            return;
        }
        // Validar error interno del producto (precio no válido)
        const error = producto.error();
        if (error) {
            callback(error);
            return;
        }
        // Si todo está bien, agregar el producto
        this.producto.push(producto);
        callback(false);
    }
    listar() {
        const lista = [];
        this.producto.forEach((p) => lista.push(p.toJSON()));
        return lista;
    }
    filtrarPorPrecio(minimo) {
        return this.producto
            .filter((p) => p.precio > minimo)
            .map((p) => p.toJSON());
    }
    productoMasBarato() {
        if (this.producto.length === 0)
            return null;
        // Se usa spread (...) para no alterar el arreglo original
        const ordenados = [...this.producto].sort((a, b) => a.precio - b.precio);
        return ordenados[0];
    }
}
