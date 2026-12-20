// Variável que armazena o valor atual do contador
// Utilizamos let porque o valor pode ser alterado
let numero = 0

// Função responsável por diminuir o contador
function diminuir() {

    // Seleciona o elemento pelo ID
    const contador = document.querySelector("#contador")

    // Verifica se o número é maior que zero
    if (numero > 0) {

        // Diminui 1 do valor atual
        numero = numero - 1

        // Exibe o valor atualizado na tela
        contador.innerHTML = numero

    } else {

        // Seleciona o parágrafo da mensagem
        const Mensagem = document.querySelector("#mensagem")

        // Remove a mensagem de aviso
        Mensagem.innerHTML = "Limite mínimo atingido!"
    }
}

// Função responsável por zerar o contador
function zerar() {

    // Seleciona o elemento pelo ID
    const contador = document.querySelector("#contador")

    // Restaura o valor da variável para zero
    numero = 0

    // Exibe o valor atualizado na tela
    contador.innerHTML = numero

    // Seleciona o parágrafo da mensagem
    const Mensagem = document.querySelector("#mensagem")

    // Remove a mensagem de aviso
    Mensagem.innerHTML = ""
}



// Função responsável por aumentar o contador
function aumentar() {

    // Seleciona o elemento pelo ID
    const contador = document.querySelector("#contador")

    // Acrescenta 1 ao valor atual da variável
    numero = numero + 1

    // Exibe o valor atualizado na tela
    contador.innerHTML = numero

    const Mensagem = document.querySelector("#mensagem")

    // Exibe o aviso de limite atingido
    Mensagem.innerHTML = ""
}