let productos = ["Mouse", "Teclado", "Monitor", "Audífonos"];

function mostrarInventario(){
        console.log("------------------------------");
        
    for(let i = 0; i< productos.length; i++){
        console.log(`${i+1}. ${productos[i]}`);
    }
    console.log("------------------------------");
}

function agregarProducto(producto){
    if(productos.indexOf(producto)!= -1){
        return console.log(`El producto ${producto} ya existe, favor de ingresar otro`);
    }else{
        productos.push(producto);
        console.log(`Producto agregado: ${producto}`)
        console.log("Inventario actualizado")
        return mostrarInventario();
    }
   
}

function eliminarUltimoProducto(){
   
    console.log(`Producto eliminado: ${ productos.pop()}`)
    console.log("Inventario actualizado")
    return mostrarInventario();
}

function remplazarProducto(indice, nuevoProducto){
    console.log(`Producto remplazado: ${ productos[indice]}`);
    console.log(`Nuevo producto: ${ nuevoProducto}`);
    productos.splice(indice, 1 , nuevoProducto);
    console.log("Inventario actualizado")
    return mostrarInventario();
}

function buscarProducto(producto){
    let indice = productos.indexOf(producto) ;
    return (indice != -1)? `Producto ${producto} encontrado en el índice ${indice}`: `No existe el producto ${producto} en el inventario`;
}

function ordenarProductos(){
    productos.sort();
    console.log("Inventario ordenado")
    mostrarInventario();
}

function mostrarCantidad(){
    console.log(`Cantidad total: ${productos.length} productos`);
}


/////////////////////////////////pruebas
console.log("Inventario actual:")
mostrarInventario();

agregarProducto("Silla");
agregarProducto("Silla");

eliminarUltimoProducto();

remplazarProducto(3, "escritorio");


console.log(buscarProducto("escritorio"));
console.log(buscarProducto("paleta"));

ordenarProductos();

mostrarCantidad();