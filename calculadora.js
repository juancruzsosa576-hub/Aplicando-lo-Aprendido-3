
class Calculadora {
  constructor() {
    console.log("Calculadora lista para usar");
  }

  sumar(a, b) {
    return a + b;
  }

  restar(a, b) {
    return a - b;
  }

  multiplicar(a, b) {
    return a * b;
  }

  dividir(a, b) {
    if (b === 0) {
      return "Error: no se puede dividir por cero";
    }
    return a / b;
  }
}

const miCalculadora = new Calculadora();

let num1 = 10;
let num2 = 5;

console.log("Suma:", miCalculadora.sumar(num1, num2));
console.log("Resta:", miCalculadora.restar(num1, num2));
console.log("Multiplicación:", miCalculadora.multiplicar(num1, num2));
console.log("División:", miCalculadora.dividir(num1, num2));
