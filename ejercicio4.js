const estudiante = {
    nombre: "laura",
    notas: [4.0, 3.8],
};

function actualizarNotas(estudiante, ...nuevasNotas) {
    return {
        ...estudiante,
        notas: [...estudiante.notas, ...nuevasNotas],
    };
}

const notaOriginal = actualizarNotas(estudiante, 4.5, 5.0);

console.log("original:", estudiante);
console.log("copia: ", notaOriginal);
