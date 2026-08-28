const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingrese el nombre del estudiante: ', (nombre) => {
  rl.question('Ingrese la nota del Parcial 1: ', (p1Input) => {
    rl.question('Ingrese la nota del Parcial 2: ', (p2Input) => {
      rl.question('Ingrese la nota del Parcial 3: ', (p3Input) => {
        const parcial1 = parseFloat(p1Input);
        const parcial2 = parseFloat(p2Input);
        const parcial3 = parseFloat(p3Input);

        const notaFinal = (parcial1 * 0.30) + (parcial2 * 0.30) + (parcial3 * 0.40);

        console.log('\n--- REPORTE FINAL ---');
        console.log(`Estudiante: ${nombre}`);
        console.log(`Nota Final Promedio: ${notaFinal.toFixed(2)}`);

        rl.close();
      });
    });
  });
});