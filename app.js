function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let deNumero = parseInt(document.getElementById('de').value);
    let ateNumero = parseInt(document.getElementById('ate').value);
    let tamanhoIntervalo = ateNumero - deNumero + 1;

    if(quantidade > tamanhoIntervalo) {
        alert('A quantidade de números a sortear não pode ser maior que o tamanho do intervalo.');
        return;
    } 

    if(deNumero > ateNumero) {
        alert('O numero inicial nao deve ser maior que o numero final');
        return;
    }

    let sorteados = [];
    let numero;

    for(i = 0; i < quantidade; i++) {
        numero = gerarNumeroAleatorio(deNumero, ateNumero);

        while(sorteados.includes(numero)) {
            numero = gerarNumeroAleatorio(deNumero, ateNumero)
        }

        sorteados.push(numero);
    }
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`;

    alterarStatusBotao();
}

function alterarStatusBotao() {
    let botaoReiniciar = document.getElementById('btn-reiniciar'); {
        if (botaoReiniciar.classList.contains('container__botao-desabilitado')) {
            botaoReiniciar.classList.remove('container__botao-desabilitado');
            botaoReiniciar.classList.add('container__botao');
        } else {
            botaoReiniciar.classList.remove('container__botao');
            botaoReiniciar.classList.add('container__botao-desabilitado');
        }
    }
}

function gerarNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
    
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusBotao();
}