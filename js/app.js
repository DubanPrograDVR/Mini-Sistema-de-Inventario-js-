let inventario = [];
let seguir = true;

// --- Función inicial ---
const iniciar = () => {
  alert("Bienvenido al Sistema de Inventario");
};

// --- Menú principal ---
const menu = () => {
  return prompt(
    "Selecciona una opción:\n" +
      "1. Agregar producto\n" +
      "2. Ver Inventario\n" +
      "3. Salir"
  );
};

// --- Agregar producto ---
const agregar_producto = () => {
  let nombre = prompt("Ingresa el nombre del producto:");
  let cantidad = parseInt(prompt("Ingresa una cantidad:"));
  let precio = parseFloat(prompt("Ingresa el precio unitario:"));

  if (!nombre || isNaN(cantidad) || isNaN(precio)) {
    alert("❌ Datos inválidos. Intenta de nuevo.");
    return;
  }

  let producto = {
    nombre: nombre,
    cantidad: cantidad,
    precio: precio,
  };

  inventario.push(producto);
  alert("✅ Producto agregado correctamente");
};

// --- Mostrar productos ---
const mostrar_productos = () => {
  if (inventario.length === 0) {
    alert("📦 El inventario está vacío");
    return;
  }

  let lista = "📋 Inventario:\n\n";
  for (let i = 0; i < inventario.length; i++) {
    let producto = inventario[i];
    lista +=
      i +
      1 +
      ". " +
      producto.nombre +
      " | Cantidad: " +
      producto.cantidad +
      " | Precio: $" +
      producto.precio +
      "\n";
  }

  alert(lista);

  // Además mostramos en la consola de forma ordenada
  console.table(inventario);
};

// --- Programa principal ---
iniciar();

while (seguir) {
  let opcion = menu();

  if (opcion === "1") {
    agregar_producto();
  } else if (opcion === "2") {
    mostrar_productos();
  } else if (opcion === "3") {
    let confirmar = confirm("¿Seguro que deseas salir?");
    if (confirmar) {
      seguir = false;
      alert("Gracias por usar el sistema");
    }
  } else {
    alert("❌ Opción no válida, intenta de nuevo");
  }
}
