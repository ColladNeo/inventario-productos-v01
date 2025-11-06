import { iProducto } from "./Cl_mProducto.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vInventario extends Cl_vGeneral {
  private btAgregarProducto: HTMLButtonElement;
  private divProductosRegistrados: HTMLDivElement;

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
    }) as HTMLDivElement;
  }

  // Mostrar todos los productos en una tabla
  mostrarProductosRegistrados() {
    this.divProductosRegistrados.innerHTML = "";
    let productos = this.controlador?.productosRegistrados();
    if (!productos) return;
    productos.forEach((producto: iProducto) => {
        this.divProductosRegistrados.innerHTML += `<tr>
          <td>${producto.nombre}</td>
          <td>${producto.precio.toFixed(2)}</td>
        </tr>`;
    });
  }

  // Agregar un nuevo producto mediante prompts
  agregarProducto() {
    let nombre = prompt("Ingrese el nombre del producto:");
    if (!nombre) return;

    let precio = prompt("Ingrese el precio del producto:");
    if (!precio) return;

    this.controlador!.agregarProducto({
      productoData: {
        nombre: nombre,
        precio: +precio,
      },
      callback: (error: string | false) => {
        if (error) alert(error);
        this.refresh();
      },
    });
  }
}
