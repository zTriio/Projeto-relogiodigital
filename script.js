const opcoes = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
};
function IniciarRelogio() {
    ObterHorario();
    setInterval(ObterHorario, 1000);
}

async function ObterHorario() {
    try {
        const resposta = await fetch('https://time.now/developer/api/ip');
        const dados = await resposta.json();
        // console.log(dados);
        const horarioAtual = new Date(dados.datetime);
        const horarioFormatado = horarioAtual.toLocaleTimeString('pt-BR', opcoes);
        document.getElementById('horario').innerText = horarioFormatado;
    } catch (erro) {
        console.error('Erro ao obter o horário:', erro);
    }
}
ObterHorario();

function AlterarFormato() {
    opcoes.hour12 = !opcoes.hour12;
    const botao = document.getElementById('botao-btn');
    botao.innerText = hour12 ? 'Formato 24h' : 'Formato 12h';
    ObterHorario();
}

function AlterarCor() {
    if (document.body.style.backgroundColor === 'black') {
        const Branco = document.querySelector('body');
        Branco.style.backgroundColor = `white`;
        Branco.style.color = `black`;
    } else {
        const Preto = document.querySelector('body');
        Preto.style.backgroundColor = `black`;
        Preto.style.color = `white`;
    }
}