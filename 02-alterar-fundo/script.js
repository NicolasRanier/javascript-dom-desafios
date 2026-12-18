// Função executada ao clicar no botão Alterar conteúdo.
function alterarFundo() {

    const restaurado = document.querySelector("#titulo")
    restaurado. textContent = "Fundo Alterado"
    
    // Seleciona o título pelo ID.
    const alterado = document.querySelector("body")
    alterado.style.background = "black"



}

// Função executada ao clicar no botão Restaurar.
function restaurarFundo() {

  const restaurado = document.querySelector("#titulo")
    restaurado. textContent = "Fundo Restaurado"
    
    // Seleciona o título pelo ID.
    const alterado = document.querySelector("body")
    alterado.style.background = ""

}