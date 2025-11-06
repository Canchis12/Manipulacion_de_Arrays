const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Luis", edad: 17 },
    { nombre: "María", edad: 30 },
    { nombre: "Carlos", edad: 15 },
    { nombre: "Sofía", edad: 22 }
  ];
  

  function filtrarUsuarios(usuarios, edadMinima) {
    return usuarios.filter(usuario => usuario.edad >= edadMinima);
  }
  
  // Prueba de ejemplo
  console.log('\nEjercicio 5: Filtrar Usuarios por Edad');
  
  const edadMinimaIngresada = 18;
  const resultado = filtrarUsuarios(usuarios, edadMinimaIngresada);
  
  console.log(`Usuarios con edad mayor o igual a ${edadMinimaIngresada}:`);
  resultado.forEach(usuario => {
    console.log(`- ${usuario.nombre}, ${usuario.edad} años`);
  });