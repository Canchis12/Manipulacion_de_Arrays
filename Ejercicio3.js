// Ejercicio 3: Sistema de gestión de inventario

// Inventario predefinido
const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 },
    { nombre: "Pantalón", precio: 35 },
    { nombre: "Gorra", precio: 15 }
  ];
  

  function buscarProducto(nombre, inventario) {
    const producto = inventario.find(item => item.nombre.toLowerCase() === nombre.toLowerCase());
    return producto || null;
  }
  
  // Pruebas de ejemplo
  console.log('\nEjercicio 3: Buscar Producto');
  
  const nombresBuscados = ["Camisa", "Zapatos", "Sombrero", "GORRA"];
  
  nombresBuscados.forEach(nombre => {
    const resultado = buscarProducto(nombre, inventario);
    if (resultado) {
      console.log(`Producto encontrado: ${resultado.nombre} - Precio: $${resultado.precio}`);
    } else {
      console.log(`Producto "${nombre}" no encontrado en el inventario.`);
    }
  });
  