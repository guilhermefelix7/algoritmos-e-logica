const prompt = require('prompt-sync')({ sigint: true });

let somaNotas = 0;
let contadorNotas = 0;
let nota;

console.log('Informe as notas dos alunos. Digite -1 para encerrar.');

do {
  const entrada = prompt('Nota: ');
  nota = Number(entrada);

  if (Number.isNaN(nota)) {
    console.log('Valor inválido. Digite um número válido ou -1 para encerrar.');
    continue;
  }

  if (nota !== -1) {
    somaNotas += nota;
    contadorNotas += 1;
  }
} while (nota !== -1);

if (contadorNotas > 0) {
  const media = somaNotas / contadorNotas;
  console.log(`Média das notas: ${media.toFixed(2)}`);
} else {
  console.log('Nenhuma nota foi informada.');
}
