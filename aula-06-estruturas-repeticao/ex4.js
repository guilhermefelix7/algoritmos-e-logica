const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let senha = "";

function pedirSenha() {
    rl.question("Digite a senha: ", function(resposta) {

        senha = resposta;

        if (senha !== "1234") {

            console.log("Senha incorreta!\n");
            pedirSenha();

        } else {

            console.log("\nAcesso permitido!");
            rl.close();

        }

    });

}

pedirSenha();