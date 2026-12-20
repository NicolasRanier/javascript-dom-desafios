// Função responsável por verificar a senha
function verificarSenha() {

    // Captura a senha digitada pelo usuário
    const senha = document.querySelector("#senha").value

    // Verifica se a senha está correta
    if (senha === "1234") {

        // Exibe a mensagem de sucesso
        const Mensagem = document.querySelector("#mensagem")
        Mensagem.innerHTML = "Acesso permitido!"

        // Altera a cor da mensagem para verde
        const CorMensagem = document.querySelector("#mensagem")
        CorMensagem.style.color = "green"

    } else {

        // Exibe a mensagem de erro
        const Mensagem = document.querySelector("#mensagem")
        Mensagem.innerHTML = "Senha incorreta!"

        // Altera a cor da mensagem para vermelho
        const CorMensagem = document.querySelector("#mensagem")
        CorMensagem.style.color = "red"
    }
}