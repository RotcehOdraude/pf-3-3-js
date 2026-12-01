//aqui va tu codigo
//Funciones matematicas
function sumar(a,b){
    return a + b;
}
console.log(sumar(1,2));

function restar(a,b){
    return a - b;
}
console.log(restar(10,5));

function multiplicar(a,b){
    return a * b;
}
console.log(multiplicar(7,2));

function dividir(a,b){
    return a / b;
}
console.log(dividir(18,3));

// Programa calculadora()

function iniciarCalculadora(){
    let operacion = prompt("¿Qué operación deseas realizar? (sumar, restar, multiplicar, dividir)");
    
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));

    if (operacion == "sumar"){
        const suma = sumar(num1,num2);
        alert(suma)
    }else if(operacion == "restar"){
        const resta = restar(num1,num2);
        alert(resta)
    }else if (operacion == "multipliar"){
        const mult = multiplicar(num1,num2);
        alert(mult)
    }else if (operacion == "dividir"){
        const divi = dividir(num1,num2);
        alert(divi)
    }else{
        alert("ESA OPERACION NO ES VALIDA")
    }
}

iniciarCalculadora()