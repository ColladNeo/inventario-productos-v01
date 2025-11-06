import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
export default class Cl_vInventario extends Cl_vGeneral {
    constructor() {
        super({ formName: "inventario" });
        // Botón para agregar producto
        this.btAgregarProducto = this.crearHTMLButtonElement("btAgregarProducto", {
            onclick: () => this.agregarProducto(),
        });
        // Contenedor para la tabla de productos registrados
        this.divProductosRegistrados = this.crearHTMLElement("divProductosRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarProductosRegistrados(),
        });
    }
    // Mostrar todos los productos en una tabla
    mostrarProductosRegistrados() {
        var _a;
        this.divProductosRegistrados.innerHTML = "";
        let productos = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.productosRegistrados();
        if (!productos)
            return;
        productos.forEach((producto) => {
            this.divProductosRegistrados.innerHTML += `<tr>
          <td>${producto.nombre}</td>
          <td>${producto.precio.toFixed(2)}</td>
        </tr>`;
        });
    }
    // Agregar un nuevo producto mediante prompts
    agregarProducto() {
        let nombre = prompt("Ingrese el nombre del producto:");
        if (!nombre)
            return;
        let precio = prompt("Ingrese el precio del producto:");
        if (!precio)
            return;
        this.controlador.agregarProducto({
            productoData: {
                nombre: nombre,
                precio: +precio,
            },
            callback: (error) => {
                if (error)
                    alert(error);
                this.refresh();
            },
        });
    }
}
