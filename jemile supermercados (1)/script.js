const slides = document.querySelectorAll('.slide-banner');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');
const containerIndicadores = document.getElementById('indicadores');

let slideAtual = 0;
const tempoTroca = 5000;
let intervaloBanner;

// Cria as bolinhas indicadoras dinamicamente
slides.forEach((_, index) => {
    const bolinha = document.createElement('div');
    bolinha.classList.add('bolinha');
    if (index === 0) bolinha.classList.add('ativo');
    bolinha.addEventListener('click', () => {
        irParaSlide(index);
        reiniciarTempo();
    });
    containerIndicadores.appendChild(bolinha);
});

const bolinhas = document.querySelectorAll('.bolinha');

function irParaSlide(index) {
    slides[slideAtual].classList.remove('ativo');
    bolinhas[slideAtual].classList.remove('ativo');

    slideAtual = (index + slides.length) % slides.length;

    slides[slideAtual].classList.add('ativo');
    bolinhas[slideAtual].classList.add('ativo');
}

function proximoSlide() {
    irParaSlide(slideAtual + 1);
}

function slideAnterior() {
    irParaSlide(slideAtual - 1);
}

function iniciarTempo() {
    intervaloBanner = setInterval(proximoSlide, tempoTroca);
}

function reiniciarTempo() {
    clearInterval(intervaloBanner);
    iniciarTempo();
}

btnProximo.addEventListener('click', () => {
    proximoSlide();
    reiniciarTempo();
});

btnAnterior.addEventListener('click', () => {
    slideAnterior();
    reiniciarTempo();
});

iniciarTempo();

// --- CONTROLE DO POP-UP E SALVAMENTO DE E-MAILS ---
const modalNotificacao = document.getElementById('modal-notificacao');
const etapaPergunta = document.getElementById('etapa-pergunta');
const etapaEmail = document.getElementById('etapa-email');

const btnAceitar = document.getElementById('btn-aceitar-notif');
const btnRecusar = document.getElementById('btn-recusar-notif');
const btnFecharModal = document.getElementById('btn-fechar-modal');

// Abre o pop-up 1 segundo após entrar no site
window.addEventListener('load', () => {
    setTimeout(() => {
        modalNotificacao.classList.add('aberto');
    }, 1000);
});

// Se clicar em "Sim, eu quero!", mostra a caixa de digitar o e-mail
btnAceitar.addEventListener('click', () => {
    etapaPergunta.classList.add('escondido');
    etapaEmail.classList.remove('escondido');
    document.getElementById('input-email-modal').focus();
});

// Se recusar ou clicar no X, fecha o pop-up
function fecharModal() {
    modalNotificacao.classList.remove('aberto');
}

btnRecusar.addEventListener('click', fecharModal);
btnFecharModal.addEventListener('click', fecharModal);

// Função para salvar o e-mail na lista local e enviar via FormSubmit
// Função para enviar o e-mail cadastrado direto para a caixa de entrada do mercado
function configurarEnvioEmail(formulario) {
    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        const campoEmail = this.querySelector('input[type="email"]');
        const emailDigitado = campoEmail.value.trim();

        if (!emailDigitado) return;

        const urlEnvio = this.action;
        if (!urlEnvio.includes('SEU_EMAIL@gmail.com')) {
            fetch(urlEnvio, {
                method: 'POST',
                body: new FormData(this),
                headers: { 'Accept': 'application/json' }
            }).catch(() => {});
        }

        alert('E-mail cadastrado com sucesso! Você receberá nossas novidades e promoções.');
        this.reset();
        fecharModal();
    });
}

configurarEnvioEmail(document.getElementById('form-newsletter-modal'));
configurarEnvioEmail(document.getElementById('form-newsletter-rodape'));