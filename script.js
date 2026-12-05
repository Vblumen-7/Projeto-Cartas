

let cartas = [];

let pontosJogador = 0;
let pontosComputador = 0;

let cartaSelecionada = null;
let vezJogador = true;
let rodadaFinalizada = false;

// CARREGAR CARTAS DO JSON
async function carregarCartas() {
    try {
        const resposta = await fetch("./cartas.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar JSON.");
        }

        cartas = await resposta.json();

        mostrarCartas();

        document.getElementById("resultado").textContent =
            "Escolha uma carta para começar!";

    } catch (erro) {
        console.error(erro);

        document.getElementById("resultado").textContent =
            "Não foi possível carregar as cartas.";
    }
}

// MOSTRAR CARTAS
function mostrarCartas() {
    const areaCartas = document.getElementById("cartas");

    areaCartas.innerHTML = "";

    cartas.forEach((carta, indice) => {
        const botao = document.createElement("button");

        botao.className = "carta";

        const imagem = document.createElement("img");
        imagem.src = carta.Imagem;
        imagem.alt = carta.nome;

        const informacoes = document.createElement("span");

        informacoes.textContent = carta.nome;

        botao.appendChild(imagem);
        botao.appendChild(informacoes);

        botao.addEventListener("click", () => {
            selecionarCarta(indice);
        });

        areaCartas.appendChild(botao);
    });
}

// SELECIONAR CARTA
function selecionarCarta(indice) {

    if (rodadaFinalizada === false &&
        cartaSelecionada !== null) {
        return;
    }

    cartaSelecionada = cartas[indice];

    if (vezJogador) {
        document.getElementById("vez").textContent =
            "Sua vez! Escolha um atributo.";

        document.getElementById("resultado").textContent =
            "Carta escolhida: " + cartaSelecionada.nome;
    } else {
        jogarBot();
    }
}

// ESCOLHER ATRIBUTO
function escolherAtributo(atributo) {

    if (!vezJogador || cartaSelecionada === null) {
        return;
    }

    compararCartas(atributo);
}

// VEZ DO COMPUTADOR
function jogarBot() {

    const atributos = ["forca", "defesa", "magia"];

    const sorteio = Math.floor(
        Math.random() * atributos.length
    );

    const atributoEscolhido = atributos[sorteio];

    document.getElementById("vez").textContent =
        "Vez do computador!";

    compararCartas(atributoEscolhido);
}

// COMPARAR CARTAS
function compararCartas(atributo) {

    const cartaJogador = cartaSelecionada;

    const cartaComputador =
        cartas[Math.floor(Math.random() * cartas.length)];

    const nomes = {
        forca: "Força",
        defesa: "Defesa",
        magia: "Magia"
    };

    const valorJogador = cartaJogador[atributo];
    const valorComputador = cartaComputador[atributo];

    let mensagem =
        "Atributo escolhido: " + nomes[atributo] + "\n\n" +
        "Sua carta: " + cartaJogador.nome +
        " (" + valorJogador + ")\n" +
        "Carta do computador: " + cartaComputador.nome +
        " (" + valorComputador + ")\n\n";

    if (valorJogador > valorComputador) {

        pontosJogador++;
        mensagem += "Você venceu a rodada!";

    } else if (valorJogador < valorComputador) {

        pontosComputador++;
        mensagem += "O computador venceu a rodada!";

    } else {

        mensagem += "Empate!";
    }

    document.getElementById("resultado").textContent =
        mensagem;

    atualizarPlacar();

    // ALTERNAR A VEZ
    vezJogador = !vezJogador;

    cartaSelecionada = null;
    rodadaFinalizada = false;

    if (vezJogador) {
        document.getElementById("vez").textContent =
            "Sua vez! Escolha uma carta.";
    } else {
        document.getElementById("vez").textContent =
            "Vez do computador! Escolha uma carta para ele.";
    }
}

// ATUALIZAR PLACAR
function atualizarPlacar() {

    document.getElementById("pontosJogador").textContent =
        pontosJogador;

    document.getElementById("pontosComputador").textContent =
        pontosComputador;
}

// REINICIAR JOGO
function reiniciarJogo() {

    pontosJogador = 0;
    pontosComputador = 0;

    cartaSelecionada = null;
    vezJogador = true;
    rodadaFinalizada = false;

    atualizarPlacar();

    document.getElementById("resultado").textContent =
        "Escolha uma carta para começar!";

    document.getElementById("vez").textContent =
        "Sua vez de escolher!";
}

// BOTÃO REINICIAR
document.getElementById("reiniciar").addEventListener(
    "click",
    reiniciarJogo
);

// INICIAR
carregarCartas();
