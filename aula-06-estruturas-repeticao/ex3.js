// Chamada do módulo 
const prompt = require('prompt-sync')()

// Explicação 
console.log('Programa que soma os números de 1 até o número digitado') 
console.log('') // Linha em branco

// Perguntar qual o numero
 let numero = parseInt(prompt('Digite um número inteiro positivo: '))
console.log('') // Linha em branco

//Lógica para fazer soma
let i = 1 //contador 
 let soma = 0

 while (i <= numero) {
     soma += i; 
     i++;
     } 

     // Exibir resultado 
      console.log('O resultado da soma: ', soma)