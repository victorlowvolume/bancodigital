window.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.cartao');
    window.addEventListener('scroll', () => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            card.classList.add('show');
        }
    });
});

function abrirModal() {
    document.getElementById('overlay').classList.add('ativo');
    document.getElementById('modal').classList.add('ativo');
    // Pequeno delay pra a animação funcionar após display:block
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.getElementById('modal').classList.add('visivel');
        });
    });
}

function fecharModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('visivel');
    // Espera a animação terminar pra esconder
    setTimeout(() => {
        document.getElementById('overlay').classList.remove('ativo');
        modal.classList.remove('ativo');
        // Reseta painéis
        document.getElementById('painel-login').style.display = 'block';
        document.getElementById('painel-cadastro').style.display = 'none';
        document.getElementById('painel-surpresa').style.display = 'none';
        document.querySelector('.abas').style.display = 'flex';
        // Reseta abas
        document.querySelectorAll('.btn-aba').forEach(btn => btn.classList.remove('ativo'));
        document.querySelectorAll('.btn-aba')[0].classList.add('ativo');
        // Limpa campos
        document.querySelectorAll('.modal-input').forEach(i => i.value = '');
        // Garante que todas as senhas voltam pra tipo password
        document.querySelectorAll('.modal-input[data-tipo="senha"]').forEach(i => i.type = 'password');
        document.querySelectorAll('.btn-ver-senha').forEach(b => b.textContent = '👁');
    }, 220);
}

document.getElementById('overlay').onclick = fecharModal;

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') fecharModal();
});

function trocarAba(qual, botaoClicado) {
    const painelAtivo = document.querySelector('.painel[style*="block"]') 
        || document.getElementById('painel-login');

    painelAtivo.style.display = 'none';

    const novoPainel = document.getElementById('painel-' + qual);
    novoPainel.style.display = 'block';

    // Reinicia a animação removendo e readicionando a classe
    novoPainel.classList.remove('painel');
    void novoPainel.offsetWidth; // força o reflow
    novoPainel.classList.add('painel');

    document.querySelectorAll('.btn-aba').forEach(btn => btn.classList.remove('ativo'));
    botaoClicado.classList.add('ativo');
}

// Toggle ver/esconder senha
function toggleSenha(inputId, botao) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        botao.textContent = '🙈';
    } else {
        input.type = 'password';
        botao.textContent = '👁';
    }
}