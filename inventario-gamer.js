let productos = ["Mouse", "Teclado", "Monitor", "Audífonos"];

function mostrarInventario() {
    console.log("------------------------------");

    for (let i = 0; i < productos.length; i++) {
        console.log(`${i + 1}. ${productos[i]}`);
    }
    console.log("------------------------------");
}

function agregarProducto(producto) {
    if (productos.indexOf(producto) != -1) {
        return console.log(`El producto ${producto} ya existe, favor de ingresar otro`);
    } else {
        productos.push(producto);
        console.log(`Producto agregado: ${producto}`)
        console.log("Inventario actualizado")
        return mostrarInventario();
    }

}

function eliminarUltimoProducto() {

    console.log(`Producto eliminado: ${productos.pop()}`)
    console.log("Inventario actualizado")
    return mostrarInventario();
}

function remplazarProducto(indice, nuevoProducto) {
    console.log(`Producto remplazado: ${productos[indice]}`);
    console.log(`Nuevo producto: ${nuevoProducto}`);
    productos.splice(indice, 1, nuevoProducto);
    console.log("Inventario actualizado")
    return mostrarInventario();
}

function buscarProducto(producto) {
    let indice = productos.indexOf(producto);
    return (indice != -1) ? `Producto ${producto} encontrado en el índice ${indice}` : `No existe el producto ${producto} en el inventario`;
}

function ordenarProductos() {
    productos.sort();
    console.log("Inventario ordenado")
    mostrarInventario();
}

function mostrarCantidad() {
    console.log(`Cantidad total: ${productos.length} productos`);
}


////////////////////////Interacción

let salida = true;
do {
    let eleccion = Number(prompt(`Bienvenido al inventario, por favor selecciona la opción que quiera realizar:
    1. Ver el inventario.
    2. Agregar un producto.
    3. Eliminar el último producto.
    4. Remplazar un producto
    5. Buscar un producto.
    6. Ordenar el inventario.
    7. Mostrar el número de productos en inventario
    8. Salir`
    ));

    switch (eleccion) {
        case 1:
            console.log("Inventario actual:")
            mostrarInventario()
            break;
        case 2:
            let producto = prompt("Ingrese el producto que quiere agregar:");
            agregarProducto(producto);
            break;
        case 3:
            eliminarUltimoProducto();
            break;
        case 4:
            let indice = prompt("Cuál es el índice del producto que desea reemplazar?");
            let nuevoProducto = prompt("Cuál es el producto que desea ingresar?");
            remplazarProducto(indice, nuevoProducto);
            break;
        case 5:
            let busqueda = prompt("Cuál producto quiere buscar?");
            console.log(buscarProducto(busqueda));
            break;
        case 6:
            ordenarProductos();
            break;
        case 7:
            mostrarCantidad();
            break;
        case 8:
            salida = false;
            console.log("Hasta luego")
            break;    
        default:
            console.error("Opción invalida, elija solo entre las opciones")
    }
}while(salida)



/////////////////////////////////pruebas
// console.log("Inventario actual:")
// mostrarInventario();

// agregarProducto("Silla");
// agregarProducto("Silla");

// eliminarUltimoProducto();

// remplazarProducto(3, "escritorio");


// console.log(buscarProducto("escritorio"));
// console.log(buscarProducto("paleta"));

// ordenarProductos();

// mostrarCantidad();