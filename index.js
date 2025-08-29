// ================================
// Proyecto Calculadora - Lab 9
// ================================

// 🔹 Función para restar
function restar(a, b) {
  return a - b;
}

// 🔹 Función para multiplicar
function multiplicar(a, b) {
  return a * b;
}

// 🔹 Función para dividir
function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

// 🔹 Función para calcular factorial
function factorial(n) {
  if (n < 0) throw new Error("No existe factorial de negativos");
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 🔹 Función para calcular exponente
function exponente(base, exp) {
  return Math.pow(base, exp);
}

// 🔹 Función para calcular raíz cuadrada
function raizCuadrada(n) {
  if (n < 0) throw new Error("No se puede calcular raíz de negativos");
  return Math.sqrt(n);
}

// ================================
// Pruebas de las funciones
// ================================
console.log("=== PRUEBAS CALCULADORA ===");
console.log("Resta 10 - 5 =", restar(10, 5));                 // 5
console.log("Multiplicar 4 * 3 =", multiplicar(4, 3));        // 12
console.log("Dividir 20 / 4 =", dividir(20, 4));              // 5
console.log("Factorial 5 =", factorial(5));                   // 120
console.log("Exponente 2^3 =", exponente(2, 3));              // 8
console.log("Raíz cuadrada de 16 =", raizCuadrada(16));       // 4
