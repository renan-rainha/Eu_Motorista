// Aplicativo Eu Motorista - Lógica JavaScript

// Função para navegar e exibir uma página
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
    }
}

// --- Prestação de Contas ---

function calcularPrestacao() {
    const roletaInicial = parseInt(document.getElementById('roleta-inicial').value) || 0;
    const roletaFinal = parseInt(document.getElementById('roleta-final').value) || 0;
    const gratuidades = parseInt(document.getElementById('gratuidades').value) || 0;
    const vt = parseInt(document.getElementById('vt').value) || 0;
    const valorPassagemRaw = document.getElementById('valor-passagem').value.replace(',', '.');
    const valorPassagem = parseFloat(valorPassagemRaw) || 0;

    if (roletaFinal < roletaInicial) {
        alert('Roleta Final deve ser maior que Roleta Inicial');
        return;
    }
    if (valorPassagem <= 0) {
        alert('Valor da passagem deve ser maior que zero');
        return;
    }

    const totalPassageiros = roletaFinal - roletaInicial;
    const totalNaoPagantes = gratuidades + vt;
    const totalPagantes = Math.max(0, totalPassageiros - totalNaoPagantes);
    const totalPagar = totalPagantes * valorPassagem;

    document.getElementById('total-passageiros').innerText = totalPassageiros;
    document.getElementById('total-nao-pagantes').innerText = totalNaoPagantes;
    document.getElementById('total-pagantes').innerText = totalPagantes;
    document.getElementById('total-pagar').innerText = totalPagar.toFixed(2).replace('.', ',');
}

function limparPrestacao() {
    ['roleta-inicial', 'roleta-final', 'gratuidades', 'vt', 'valor-passagem'].forEach(id => {
        document.getElementById(id).value = '';
    });
    ['total-passageiros', 'total-nao-pagantes', 'total-pagantes', 'total-pagar'].forEach(id => {
        document.getElementById(id).innerText = (id === 'total-pagar') ? '0,00' : '0';
    });
}

function salvarPrestacao() {
    const dataAtual = new Date().toISOString().split('T')[0];
    const prestacoes = JSON.parse(localStorage.getItem('prestacoes')) || [];

    const novoRegistro = {
        id: Date.now(),
        data: dataAtual,
        roletaInicial: parseInt(document.getElementById('roleta-inicial').value) || 0,
        roletaFinal: parseInt(document.getElementById('roleta-final').value) || 0,
        gratuidades: parseInt(document.getElementById('gratuidades').value) || 0,
        vt: parseInt(document.getElementById('vt').value) || 0,
        valorPassagem: parseFloat(document.getElementById('valor-passagem').value.replace(',', '.')) || 0,
        totalPassageiros: parseInt(document.getElementById('total-passageiros').innerText) || 0,
        totalNaoPagantes: parseInt(document.getElementById('total-nao-pagantes').innerText) || 0,
        totalPagantes: parseInt(document.getElementById('total-pagantes').innerText) || 0,
        totalPagar: parseFloat(document.getElementById('total-pagar').innerText.replace(',', '.')) || 0
    };

    prestacoes.push(novoRegistro);
    localStorage.setItem('prestacoes', JSON.stringify(prestacoes));

    alert('Registro de prestação de contas salvo!');
}

// --- Folha de Ponto --- 

function calcularFolhaPonto() {
    const cargaHorariaStr = document.getElementById('carga-horaria').value || '00:00';
    const horaEntradaStr = document.getElementById('hora-entrada').value || '00:00';
    const horaSaidaStr = document.getElementById('hora-saida').value || '00:00';

    function toMinutes(hhmm) {
        const [hh, mm] = hhmm.split(':').map(Number);
        return hh * 60 + mm;
    }

    const cargaHoraria = toMinutes(cargaHorariaStr);
    let entrada = toMinutes(horaEntradaStr);
    let saida = toMinutes(horaSaidaStr);

    if (saida < entrada) {
        // Turno da meia-noite
        saida += 24 * 60;
    }

    const duracao = saida - entrada;
    const horasExtras = Math.max(0, duracao - cargaHoraria);

    function toHHMM(mins) {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    document.getElementById('carga-dia').innerText = toHHMM(duracao);
    document.getElementById('horas-extras').innerText = toHHMM(horasExtras);
}

function limparFolhaPonto() {
    ['carga-horaria', 'hora-entrada', 'hora-saida'].forEach(id => {
        document.getElementById(id).value = '';
    });
    ['carga-dia', 'horas-extras'].forEach(id => {
        document.getElementById(id).innerText = '00:00';
    });
}

function salvarFolhaPonto() {
    const dataAtual = new Date().toISOString().split('T')[0];
    const folhas = JSON.parse(localStorage.getItem('folhas')) || [];

    const novoRegistro = {
        id: Date.now(),
        data: dataAtual,
        cargaHoraria: document.getElementById('carga-horaria').value || '00:00',
        horaEntrada: document.getElementById('hora-entrada').value || '00:00',
        horaSaida: document.getElementById('hora-saida').value || '00:00',
        horasExtras: document.getElementById('horas-extras').innerText || '00:00'
    };

    folhas.push(novoRegistro);
    localStorage.setItem('folhas', JSON.stringify(folhas));

    alert('Registro de folha de ponto salvo!');
}

// --- Histórico ---

function carregarHistorico() {
    // essa função deve carregar e mostrar opções de registros existentes para editar, apagar etc.
    // Será implementado conforme necessário
}

// --- Editar, Apagar e Exportar (esboço) ---

function salvarEdicao() {
    alert('Funcionalidade de salvar edição será implementada.');
}

function cancelarEdicao() {
    showPage('historico-page');
}

function apagarRegistro() {
    alert('Funcionalidade de apagar registro será implementada.');
}

function exportarDados() {
    alert('Funcionalidade de exportar dados será implementada.');
}

// Inicialização padrão
document.addEventListener('DOMContentLoaded', function () {
    showPage('home-page');
});
