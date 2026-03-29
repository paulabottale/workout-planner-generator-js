//1. definir variables (nombre, edad, nivel y tiempo)
let personName = prompt("Enter your name:");
let personAge = Number(prompt("Enter your age:"));
let workoutLevel = prompt("Enter your level (beginner/intermediate/advanced):");
let workoutTime = Number(prompt("Enter your workout time (in minutes):"));

//2. validaciones 
if (!personName || personName === ""){
    console.log("Please enter a valid name")
}

else if (!workoutLevel || workoutLevel === "" ){
    console.log("Please enter a valid workout level")
}

else if (isNaN(workoutTime) || workoutTime <= 0){
    console.log("Please enter a valid workout time in minutes")
}

else if (isNaN(personAge) || personAge <= 0){
    console.log("Please enter a valid age")
}
else{
    if(personAge < 15){
    console.log("you have to be older than 15 years old to workout")
}

// en caso de que lo anterior sea false mostramos el resultado
// TIPO DE RUTINA
 
    let tipoDeRutina = "";

    if(workoutLevel === "beginner"){
        tipoDeRutina = "ligth full body routine";
    }

    else if(workoutLevel === "intermediate"){
        tipoDeRutina = "moderate routine by muscle groups";
    }

    else if(workoutLevel === "advanced"){
        tipoDeRutina = "intense routine by muscle groups";
    }

    else{
        tipoDeRutina = "invalid workout level";
    }


//AJUSTE POR TIEMPO
if(workoutTime < 30){
    tipoDeRutina += "(quick session)";
}

else if(workoutTime >= 30 && workoutTime <= 60) {
    tipoDeRutina += "(standard session)";

}

else{
    tipoDeRutina += "(complete session)";
}

console.log("----------- WORKOUT PLAN -----------");
console.log(`${personName}, your recommended routine is: ${tipoDeRutina}`);

}


