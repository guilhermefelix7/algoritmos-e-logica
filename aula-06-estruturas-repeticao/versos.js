// npm install prompt-sync

// Chamada do módulo
const prompt = require('prompt-sync')()


// Laço FOR para repetição das frases
for (let i =  1; i <= 5; i++) {
    console.log('volta o cão arrependido')
    console.log('Com suas orelhas tão fartas...')
    console.log('Com seu osso roído...')
    console.log('E o rabo entre as patas')
    console.log('-----------------------...')

    // Pausa para o usuário ler as frases
    prompt('Pressione Enter para continuar...')
}