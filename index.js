// Calculadora base (Lab 9)
console.log("=== Calculadora Iniciada ===");

function raizCuadrada(n) {
  if (n < 0) throw new Error("No se puede calcular raíz de negativos");
  return Math.sqrt(n);
}

// Pruebas
console.log("Raíz cuadrada de 16 =", raizCuadrada(16)); // 4
