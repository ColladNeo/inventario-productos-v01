import Cl_mProducto from "./Cl_mProducto.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    /**
     * Agrega un nuevo producto al inventario
     * @param {{ productoData: iProducto; callback: Function }}
     */
    agregarProducto({ productoData, callback, }) {
        this.modelo.agregarProducto({
            producto: new Cl_mProducto(productoData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    /**
     * Devuelve todos los productos registrados
     * @returns {iProducto[]}
     */
    productosRegistrados() {
        return this.modelo.listar();
    }
}
