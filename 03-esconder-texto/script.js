// Função responsável por esconder o texto
function esconderTexto() {

    // Seleciona o parágrafo pelo ID
    const semTexto = document.querySelector("#mensagem")

    // Esconde o texto sem remover o espaço que ele ocupa
    semTexto.style.visibility = "hidden"
}


// Função responsável por mostrar o texto novamente
function aparecerTexto() {

    // Seleciona o parágrafo pelo ID
    const comTexto = document.querySelector("#mensagem")

    // Torna o texto visível novamente
    comTexto.style.visibility = "visible"
}