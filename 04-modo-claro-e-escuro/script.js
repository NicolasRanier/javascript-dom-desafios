function alternarTema() {

    const FundoBlack = document.querySelector("body")

    // SE o fundo estiver preto
    if (FundoBlack.style.background === "black") {

        // Restaura o fundo
        FundoBlack.style.background = ""

        // Restaura o botão
        const TextoBotao = document.querySelector("#alternar")
        TextoBotao.innerHTML = "Ativar modo escuro"

        // Restaura o título
        const ModoEscuro = document.querySelector("#titulo")
        ModoEscuro.innerHTML = "Modo Claro"

        // Restaura a cor dos textos
        const TextoModoClaro = document.querySelector("body")
        TextoModoClaro.style.color = ""

        // Restaura a borda
        const CorCard = document.querySelector(".card")
        CorCard.style.borderColor = ""

    } else {

        // SENÃO, coloca o fundo preto
        FundoBlack.style.background = "black"

        // Altera o botão
        const TextoBotao = document.querySelector("#alternar")
        TextoBotao.innerHTML = "Ativar modo claro"

        // Altera o título
        const ModoEscuro = document.querySelector("#titulo")
        ModoEscuro.innerHTML = "Modo Escuro"

        // Altera a cor dos textos
        const TextoModoClaro = document.querySelector("body")
        TextoModoClaro.style.color = "#00ff00"

        // Altera a borda
        const CorCard = document.querySelector(".card")
        CorCard.style.borderColor = "#00ff00"

    }
}