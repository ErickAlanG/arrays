let frutas = ["manzana", "pera", "naranja", "fresa"]
console.log(frutas);

////////////////ACTIVIDAD 1//////////
function mostrarCantidad(arr){
    return console.log(arr.length);
}

mostrarCantidad(frutas);


//////////////ACTIVIDAD 2///////////////
function agregarProducto(arr, nuevoElemento){
    return arr.push(nuevoElemento);
}

agregarProducto(frutas, "plátano");
console.log(frutas);


//////////////ACTIVIDAD 4///////////////
function remplazarProducto(arr, indice, nuevoValor){
    return arr.splice(indice, 1, nuevoValor);

}

remplazarProducto(frutas, 3, "guayaba");
console.log(frutas);