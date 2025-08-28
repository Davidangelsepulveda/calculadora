
/* let nombre = prompt("Ingrese su nombre:");
let edad = parseInt(prompt("Ingrese su edad:"));
let estaca = prompt("Ingrese el nombre de su estaca:");

let estacaNormalizada = estaca.toLowerCase();

let mensaje = (edad >= 18) 
  ? (estacaNormalizada === "miraflores"
      ? `Hola ${nombre}, sea Bienvenido al sistema.`
      : `Hola ${nombre}, se encuentra en la estaca equivocada.`)
  : `Hola ${nombre}, no tienes acceso.`;

// Mostrar resultado
alert(mensaje); */

// 📌 Calculadora de Áreas Geométricas
function calcularAreas() {
  let opcion;

  do {
    opcion = prompt(
      "📐 Calculadora de Áreas Geométricas\n\n" +
      "Seleccione una opción:\n" +
      "1. Calcular el área de un Cuadrado\n" +
      "2. Calcular el área de un Rectángulo\n" +
      "3. Calcular el área de un Triángulo\n" +
      "4. Salir"
    );

    switch (opcion) {
      case "1": // 🔹 Cuadrado
        let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
        if (isNaN(lado) || lado <= 0) {
          alert("❌ Error: valor no válido. Intente nuevamente.");
        } else {
          let areaC = lado * lado;
          alert("✅ El área del cuadrado es: " + areaC);
        }
        break;

      case "2": // 🔹 Rectángulo
        let baseR = parseFloat(prompt("Ingrese la base del rectángulo:"));
        let alturaR = parseFloat(prompt("Ingrese la altura del rectángulo:"));
        if (isNaN(baseR) || isNaN(alturaR) || baseR <= 0 || alturaR <= 0) {
          alert("❌ Error: valores no válidos. Intente nuevamente.");
        } else {
          let areaR = baseR * alturaR;
          alert("✅ El área del rectángulo es: " + areaR);
        }
        break;

      case "3": // 🔹 Triángulo
        let baseT = parseFloat(prompt("Ingrese la base del triángulo:"));
        let alturaT = parseFloat(prompt("Ingrese la altura del triángulo:"));
        if (isNaN(baseT) || isNaN(alturaT) || baseT <= 0 || alturaT <= 0) {
          alert("❌ Error: valores no válidos. Intente nuevamente.");
        } else {
          let areaT = (baseT * alturaT) / 2;
          alert("✅ El área del triángulo es: " + areaT);
        }
        break;

      case "4": // 🔹 Salir
        alert("👋 Gracias por usar la calculadora de áreas.");
        break;

      default:
        alert("⚠️ Opción no válida. Intente nuevamente.");
    }
  } while (opcion !== "4");
}

// 🚀 Ejecutar la calculadora
calcularAreas();



