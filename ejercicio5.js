const inventarioInicial = [
    { id: 1, nombre: "teclado", precio: 121.0 },
    { id: 2, nombre: "mouse", precio: 157.0 },
];

function agregarItems(lista, ...items) {
    return [...lista, ...items];
}

function obtenerInfo(item) {
    try {
        const { id, nombre, precio } = item;

        if (id === undefined || nombre === undefined || precio === undefined) {
            throw new Error("La informacion del item no esta completa");
        }

        return `Producto: ${nombre} | ID: ${id} | Precio: $${precio}`;
    } catch (error) {
    return `Error en el inventario: ${error.message}`;
    }
}

const inventarioFinal = agregarItems(inventarioInicial, { id: 3, nombre: "Monitor", precio: 150 }, { id: 4, nombre: "Cámara" });

console.log("invntario actualizado", inventarioFinal);
console.log(obtenerInfo(inventarioFinal[2]));
console.log(obtenerInfo(inventarioFinal[3]));
console.log("\n¿El inventario original cambió?", inventarioInicial.length === inventarioFinal.length ? "Sí" : "No");
