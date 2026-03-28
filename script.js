//1. definir variables (nombre, edad, nivel y tiempo)
let nombre = prompt("Nombre:");
let edad = Number(prompt("Edad:"));
let nivel = prompt("Nivel (principiante/intermedio/avanzado):");
let tiempo = Number(prompt("Timepo disponible (minutos):"));

//2. validaciones 
if (nombre === "" || nivel === "" || isNaN(edad) || isNaN(tiempo)){
    console.log("datos invalidos")
}

// 3. filtrar
else if(edad < 14){
    console.log("debes ser mayor de 14 años para entrenar")
}

// en caso de que lo anterior sea false mostramos el resultado
// TIPO DE RUTINA
else{
    let tipoDeRutina = "";

    if(nivel === "principiante"){
        tipoDeRutina = "Rutina full body ligera";
    }

    else if(nivel === "intermedio"){
        tipoDeRutina = "Rutina dividia en tren superior/inferior";
    }

    else if(nivel === "avanzado"){
        tipoDeRutina = "Rutina intensa por grupos musculares";
    }

    else{
        tipoDeRutina = "Nivel no reconocido";
    }


//AJUSTE POR TIEMPO
if(tiempo < 30){
    tipoDeRutina += "(version corta)";
}

else if(tiempo >= 30 && tiempo <= 60) {
    tipoDeRutina += "(duracion estandar)";

}

else{
    tipoDeRutina += "(entrenamiento completo)"
}

console.log("Hola:" + nombre)
console.log("Recomendacion del dia:" + tipoDeRutina)

}
