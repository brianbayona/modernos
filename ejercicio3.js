let informacion = {
    ciudad: "bogota",
    pais: "colombia",
};

function mostrardireccion(objeto) {
    try {
        const { ciudad, pais } = objeto;
        if (!ciudad || !pais) {
            //tambien puedo hacer un if (!ciudad) {throw} "La información de la dirección no es válida" ;y (!pais) {throw} "La información de la dirección no es válida", pero uso esta manera para hacerlo mas rapido y eficiente
            throw new Error("La información de la dirección no es válida");
        }
        console.log("ciudad: ", ciudad, "pais: ", pais);
    } catch (error) {
        console.error("Ocurrió un error:", error.message);
    }
}

mostrardireccion(informacion);
mostrardireccion({});
