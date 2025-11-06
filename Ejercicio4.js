function calcularPromedio(notas) {
    if (notas.length === 0) return 0;
  
    const suma = notas.reduce((total, nota) => total + nota, 0);
    const promedio = suma / notas.length;
    return parseFloat(promedio.toFixed(2));
  }
  
  // Pruebas de ejemplo
  console.log('\nEjercicio 4: Calcular Promedio de Notas');
  

  const entradaUsuario = "4.5,3.8,5,4.2,3.9";

  const notas = entradaUsuario.split(',').map(n => parseFloat(n));
  

  const resultado = calcularPromedio(notas);
  console.log(`Notas ingresadas: ${notas.join(', ')}`);
  console.log(`Promedio: ${resultado}`);