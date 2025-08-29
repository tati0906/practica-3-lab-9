// Calculadora base (Lab 9)
console.log("=== Calculadora Iniciada ===");

function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

// Pruebas
console.log("Dividir 20 / 4 =", dividir(20, 4)); // 5

