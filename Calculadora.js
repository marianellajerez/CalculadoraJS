const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// --- funciones básicas ---
function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) {
  if (b === 0) return 'Error: no se puede dividir entre 0';
  return a / b;
}

// Helper: convierte rl.question a Promise para usar async/await
function pregunta(texto) {
  return new Promise(resolve => {
    rl.question(texto, respuesta => resolve(respuesta));
  });
}

async function main() {
  console.log('Calculadora en consola. Escribe "salir" en cualquier momento para terminar.\n');

  while (true) {
    // Pregunta primer número
    let entrada1 = (await pregunta('Primer número: ')).trim();
    if (entrada1.toLowerCase() === 'salir') break;
    let num1 = parseFloat(entrada1);
    if (isNaN(num1)) {
      console.log('Eso no es un número válido. Intenta de nuevo.\n');
      continue;
    }

    // Pregunta operación
    let oper = (await pregunta('Operación (+, -, *, /): ')).trim();
    if (oper.toLowerCase() === 'salir') break;
    if (!['+','-','*','/'].includes(oper)) {
      console.log('Operación no válida. Usa +, -, * o /.\n');
      continue;
    }

    // Pregunta segundo número
    let entrada2 = (await pregunta('Segundo número: ')).trim();
    if (entrada2.toLowerCase() === 'salir') break;
    let num2 = parseFloat(entrada2);
    if (isNaN(num2)) {
      console.log('Eso no es un número válido. Intenta de nuevo.\n');
      continue;
    }

    // Calcula resultado
    let resultado;
    switch (oper) {
      case '+': resultado = sumar(num1, num2); break;
      case '-': resultado = restar(num1, num2); break;
      case '*': resultado = multiplicar(num1, num2); break;
      case '/': resultado = dividir(num1, num2); break;
    }

    console.log(`Resultado: ${resultado}\n---\n`);
    // vuelve a comenzar el while para permitir otra operación
  }

  console.log('\nGracias por usar la calculadora. ¡Adiós! 💛');
  rl.close();
}

// Ejecuta la calculadora
main();
