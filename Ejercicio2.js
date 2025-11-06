
function validarContraseña(contraseña) {
    const tieneLongitud = contraseña.length >= 8;
    const tieneNumero = /\d/.test(contraseña);
    const tieneMayuscula = /[A-Z]/.test(contraseña);
  
    return tieneLongitud && tieneNumero && tieneMayuscula;
  }
  
  // Pruebas de ejemplo
  console.log('\nEjercicio 2: Validar Contraseña');
  
  const ejemplos = [
    "Hola123",
    "hola1234",
    "HOLA1234",
    "HolaMundo1",
    "12345678"
  ];
  
  ejemplos.forEach((pass) => {
    const resultado = validarContraseña(pass);
    console.log(`"${pass}" → ${resultado ? "válida" : "inválida"}`);
  });