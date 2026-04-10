const usuarioOriginal = {
nombre: "Carlos",
edad: 25
};

// Copia correcta: se crea un nuevo objeto
const usuarioCopia = { ...usuarioOriginal };

// Modificamos la copia
usuarioCopia.edad = 30;

console.log(usuarioOriginal.edad); // 25 El original NO se modifica
console.log(usuarioCopia.edad); // 30