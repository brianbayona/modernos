function registrarUsuarios({ nombre, edad }, ...usuarioprincipal) {
    let num = usuarioprincipal.length;
    console.log(`usuario principal: ${nombre}, edad ${edad}, usuarios adicionales registrados ${num}`);
}
const estudiante = { nombre: "brian", edad: "16" };

registrarUsuarios(estudiante, "josue", "yoinel", "duvan", "poveda");
