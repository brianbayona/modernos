const productos = ["teclado", "mouse", "pantalla"];

function agregarProducto(lista, nuevoProducto) {
    const listanueva = [...lista, nuevoProducto];
    return listanueva;
}
const productofinal = agregarProducto(productos, "cpu");
console.log(productos);
console.log(productofinal);

//console.log(productos === productofinal);
