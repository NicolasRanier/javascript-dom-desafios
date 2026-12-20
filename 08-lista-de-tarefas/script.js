// Função responsável por adicionar uma nova tarefa
function adicionarTarefa() {

    // Captura o texto digitado pelo usuário
    const Tarefa = document.querySelector("#tarefa").value

    // Verifica se o campo está vazio
    if (Tarefa === "") {

        // Exibe uma mensagem de alerta
        const MensagemDeAlerta = document.querySelector("#mensagem")
        MensagemDeAlerta.innerHTML = "Digite uma tarefa!"

    } else {

        // Remove a mensagem de alerta
        const MensagemDeAlerta = document.querySelector("#mensagem")
        MensagemDeAlerta.innerHTML = ""

        // Cria um novo elemento para a tarefa
        const NovaTarefa = document.createElement("li")
        NovaTarefa.textContent = Tarefa

        // Seleciona a lista e adiciona a nova tarefa
        const Lista = document.querySelector("#lista")
        Lista.appendChild(NovaTarefa)

        // Limpa o campo de digitação
        const CampoTarefa = document.querySelector("#tarefa")
        CampoTarefa.value = ""

        // Cria o botão de exclusão
        const BotaoExcluir = document.createElement("button")
        BotaoExcluir.textContent = "Excluir"

        // Adiciona o botão dentro da tarefa
        NovaTarefa.appendChild(BotaoExcluir)

        // Remove a tarefa quando o botão é clicado
        BotaoExcluir.onclick = function() {
            NovaTarefa.remove()
        }
    }
}