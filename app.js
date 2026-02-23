// Cria uma lista (array) vazia para guardar os números que já foram sorteados
let listaDeNumerosSorteados = [];
// Define qual é o número máximo que pode ser sorteado (de 1 até 10)
let numeroLimite = 10;
// Chama a função para gerar o primeiro número secreto assim que o jogo abre
let numeroSecreto = gerarNumeroAleatorio();
// Cria a variável de tentativas e inicia com o valor 1
let tentativas = 1;

// Função criada para exibir um texto dentro de uma tag específica do HTML
function exibirTextoNaTela(tag, texto) {
    // Busca no documento HTML a tag passada como parâmetro (ex: 'h1' ou 'p')
    let campo = document.querySelector(tag);
    // Insere o texto passado como parâmetro dentro dessa tag HTML
    campo.innerHTML = texto;
    // Verifica se o navegador tem suporte à leitura de tela em voz alta (Web Speech API)
    if ('speechSynthesis' in window) {
        // Cria um objeto de voz com o texto que deve ser lido
        let utterance = new SpeechSynthesisUtterance(texto);
        // Define o idioma da voz para Português do Brasil
        utterance.lang = 'pt-BR';
        // Define a velocidade da fala (1.2 é um pouco mais rápido que o normal)
        utterance.rate = 1.2;
        // Pede para o navegador falar o texto em voz alta
        window.speechSynthesis.speak(utterance);
    // Caso o navegador não suporte a voz
    } else {
        // Mostra uma mensagem de erro no console do desenvolvedor
        console.log("Web Speech API não suportada neste navegador.");
    }
}

// Função para colocar os textos iniciais do jogo na tela
function exibirMensagemInicial() {
    // Altera o título <h1> para "Jogo do número secreto"
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    // Altera o parágrafo <p> com as instruções do jogo
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

// Chama a função para que as mensagens apareçam logo que a página carrega
exibirMensagemInicial();

// Função que é ativada quando o usuário clica no botão "Chutar"
function verificarChute() {
    // Pega o valor (número) que o usuário digitou no campo <input>
    let chute = document.querySelector('input').value;
    
    // Verifica se o chute do usuário é igual ao número secreto
    if (chute == numeroSecreto) {
        // Mostra a mensagem de acerto no título <h1>
        exibirTextoNaTela('h1', 'Acertou!');
        // Decide se usa a palavra "tentativa" (singular) ou "tentativas" (plural)
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        // Cria uma frase com a quantidade de tentativas que o jogador precisou
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        // Mostra a frase de tentativas no parágrafo <p>
        exibirTextoNaTela('p', mensagemTentativas);
        // Remove o bloqueio (disabled) do botão "Novo Jogo" para permitir jogar novamente
        document.getElementById('reiniciar').removeAttribute('disabled');
        
    // Se o usuário errou o chute
    } else {
        // Verifica se o número chutado é maior que o número secreto
        if (chute > numeroSecreto) {
            // Dá a dica de que o número secreto é menor
            exibirTextoNaTela('p', 'O número secreto é menor');
        // Se não é maior, então o chute é menor que o número secreto
        } else {
            // Dá a dica de que o número secreto é maior
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        // Aumenta o número de tentativas em +1
        tentativas++;
        // Chama a função para limpar o campo onde o usuário digitou
        limparCampo();
    }
}

// Função que gera um número aleatório e gerencia os números já sorteados
function gerarNumeroAleatorio() {
    // Gera um número aleatório de 1 a 10 e o transforma em um número inteiro
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    // Verifica quantos números já foram sorteados e guardados na lista
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    
    // Se a lista já tiver 10 números (todos os números possíveis já foram sorteados)
    if (quantidadeDeElementosNaLista == numeroLimite) {
        // Esvazia a lista para o jogo poder continuar infinitamente
        listaDeNumerosSorteados = [];
    }
    
    // Verifica se o número gerado agora já está na lista de números que já saíram
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        // Se já saiu, chama a função de novo para tentar gerar outro número diferente
        return gerarNumeroAleatorio();
    // Se o número for inédito
    } else {
        // Adiciona esse novo número na lista de sorteados
        listaDeNumerosSorteados.push(numeroEscolhido);
        // Retorna o número para ser usado no jogo
        return numeroEscolhido;
    }
}

// Função para apagar o número que o usuário digitou no campo
function limparCampo() {
    // Seleciona o campo <input> do HTML
    let chute = document.querySelector('input');
    // Muda o valor do campo para vazio
    chute.value = '';
}

// Função que reseta todo o jogo quando o usuário clica no botão "Novo Jogo"
function reiniciarJogo() {
    // Gera um novo número secreto
    numeroSecreto = gerarNumeroAleatorio();
    // Limpa o input
    limparCampo();
    // Reseta as tentativas de volta para 1
    tentativas = 1;
    // Coloca os textos iniciais de volta na tela
    exibirMensagemInicial();
    // Bloqueia (desabilita) novamente o botão "Novo Jogo"
    document.getElementById('reiniciar').setAttribute('disabled', true);
}