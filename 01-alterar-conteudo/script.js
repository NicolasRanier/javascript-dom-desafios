// Função executada ao clicar no botão Alterar conteúdo.
function alterarConteudo() {

    // Seleciona o título pelo ID.
    const alterado = document.querySelector("#titulo")

    // Altera o conteúdo textual do título.
    alterado.textContent = "Conteúdo Alterado"

    // Altera a cor do título para verde.
    alterado.style.color = "green"

    // Altera o tamanho da fonte para 40px.
    alterado.style.fontSize = "40px"
}

// Função executada ao clicar no botão Restaurar.
function restaurarConteudo() {

    // Seleciona o título pelo ID.
    const restaurado = document.querySelector("#titulo")

    // Restaura o texto original.
    restaurado.textContent = "Desafio DOM"

    // Remove os estilos aplicados pelo JavaScript,
    // retornando aos estilos originais do CSS.
    restaurado.style.color = ""
    restaurado.style.fontSize = ""
}