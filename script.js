/*
 * Analista: Este script controla:
 * 1. O menu mobile (hambúrguer)
 * 2. A validação rigorosa do formulário de contato
 * 3. As notificações "toast" (balão) estilizadas
 *
 * Créditos: V. Floriano
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- CÓDIGO DO MENU HAMBÚRGUER ---
    const menuHamburguer = document.querySelector('.menu-hamburguer');
    const navLinks = document.querySelector('.nav-links');

    if (menuHamburguer && navLinks) { 
        menuHamburguer.addEventListener('click', () => {
            navLinks.classList.toggle('ativo');
            menuHamburguer.classList.toggle('ativo');
        });

        // Opcional: Fechar o menu ao clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('ativo')) {
                    navLinks.classList.remove('ativo');
                    menuHamburguer.classList.remove('ativo');
                }
            });
        });
    }

    // --- CÓDIGO DO FORMULÁRIO DE CONTATO ---
    const form = document.getElementById('form-contato');
    const toast = document.getElementById('toast-notificacao');

    if (form && toast) {
        form.addEventListener('submit', function(event) {
            // 1. Impede o envio real do formulário
            event.preventDefault(); 
            
            // 2. Executa a validação rigorosa
            if (validarFormulario()) {
                // Se for válido
                mostrarToast("Mensagem enviada com sucesso! Entraremos em contato em breve.", "sucesso");
                this.reset(); // Limpa o formulário
            } else {
                // Se for inválido
                mostrarToast("Por favor, corrija os campos destacados.", "erro");
            }
        });
    }

    /**
     * Função de Validação Rigorosa
     * Verifica nome, email (RegEx), telefone (RegEx) e mensagem
     */
    function validarFormulario() {
        let isValido = true;
        
        // Remove todos os erros antigos
        document.querySelectorAll('.campo-invalido').forEach(el => el.classList.remove('campo-invalido'));

        // Campos
        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const telefone = document.getElementById('telefone');
        const mensagem = document.getElementById('mensagem');

        // 1. Valida Nome
        if (nome.value.trim().length < 2) { // Mínimo de 2 caracteres
            isValido = false;
            nome.classList.add('campo-invalido');
        }

        // 2. Valida E-mail (RegEx para "ss@ss")
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // Checa se tem pelo menos 2 chars depois do .
        if (!emailRegex.test(email.value)) {
            isValido = false;
            email.classList.add('campo-invalido');
        }

        // 3. Valida Telefone (RegEx para "ss")
        // Remove ( ), - e espaços, depois checa se tem 10 ou 11 dígitos
        const telefoneLimpo = telefone.value.replace(/[\s()-]/g, '');
        if (telefoneLimpo.length < 10 || !/^\d+$/.test(telefoneLimpo)) {
            isValido = false;
            telefone.classList.add('campo-invalido');
        }

        // 4. Valida Mensagem
        if (mensagem.value.trim().length < 10) { // Mínimo de 10 caracteres
            isValido = false;
            mensagem.classList.add('campo-invalido');
        }
        
        return isValido;
    }

    /**
     * Função do "Balão" (Toast)
     * Mostra a notificação estilizada e a esconde
     */
    let toastTimer;
    function mostrarToast(mensagem, tipo = 'sucesso') {
        // Limpa qualquer toast anterior
        clearTimeout(toastTimer);

        toast.innerText = mensagem;
        toast.className = 'toast-visivel'; // Remove 'toast-escondido'

        // Adiciona classe de 'sucesso' ou 'erro'
        if (tipo === 'erro') {
            toast.classList.add('toast-erro');
        } else {
            toast.classList.remove('toast-erro');
        }

        // Esconde o balão automaticamente após 3 segundos
        toastTimer = setTimeout(() => {
            toast.className = 'toast-escondido';
        }, 3000);
    }

});