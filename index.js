// Calculadora base (Lab 9)
console.log("=== Calculadora Iniciada ===");

function factorial(n) {
  if (n < 0) throw new Error("No existe factorial de negativos");
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Pruebas
console.log("Factorial 5 =", factorial(5)); // 120
