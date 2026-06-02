const prompt = require('prompt-sync')({ sigint: true });

const entrada = prompt('Digite um número inteiro: ');
const numero = Number(entrada);

if (!Number.isInteger(numero)) {
  console.log('Valor inválido. Digite um número inteiro.');
} else {
  console.log(`Tabuada de ${numero}:`);
  for (let i = 1; i <= 10; i += 1) {
    const resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
  }
}
