const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Monto aportado por el Mesero 1: ', (m1Input) => {
  rl.question('Monto aportado por el Mesero 2: ', (m2Input) => {
    rl.question('Monto aportado por el Mesero 3: ', (m3Input) => {
      const mesero1 = parseFloat(m1Input);
      const mesero2 = parseFloat(m2Input);
      const mesero3 = parseFloat(m3Input);

      // Lógica según la guía
      const montoTotal = mesero1 + mesero2 + mesero3;
      const comisionAdmin = montoTotal * 0.05;
      const montoNeto = montoTotal - comisionAdmin;
      const pagoIndividual = montoNeto / 3;

      // Resumen ordenado con .toFixed(2)
      console.log('\n--- REPARTO DE PROPINAS ---');
      console.log(`Monto Total Recolectado: $${montoTotal.toFixed(2)}`);
      console.log(`Comisión Administrativa (5%): $${comisionAdmin.toFixed(2)}`);
      console.log(`Monto Neto a Repartir: $${montoNeto.toFixed(2)}`);
      console.log(`Pago Individual por Mesero: $${pagoIndividual.toFixed(2)}`);

      rl.close();
    });
  });
});