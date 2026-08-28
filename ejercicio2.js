const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const TASA_CAMBIO = 0.92;
const COMISION_PORCENTAJE = 0.03;

rl.question('Ingrese el monto en Dólares (USD): ', (montoInput) => {
  const montoInicial = parseFloat(montoInput);

  const comisionUSD = montoInicial * COMISION_PORCENTAJE;
  const montoNetoUSD = montoInicial - comisionUSD;
  const totalEuros = montoNetoUSD * TASA_CAMBIO;

  console.log('\n--- RESUMEN DE CONVERSIÓN ---');
  console.log(`Monto Inicial: $${montoInicial.toFixed(2)} USD`);
  console.log(`Comisión (3%): $${comisionUSD.toFixed(2)} USD`);
  console.log(`Monto a Convertir: $${montoNetoUSD.toFixed(2)} USD`);
  console.log(`Total Recibido: €${totalEuros.toFixed(2)} EUR`);

  rl.close();
});