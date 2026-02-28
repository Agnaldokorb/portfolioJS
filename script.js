/**
 * LANDING PAGE - ARQUIVO JAVASCRIPT
 * Desenvolvido para o desafio acadêmico SCTEC 2026
 * 
 * Funcionalidades:
 * - Navegação responsiva com menu hambúrguer
 * - Validação de formulário
 * - Animações dinâmicas ao scroll
 * - Efeitos visuais interativos
 */

// ==========================================
// 1. VARIÁVEIS E SELETORES DO DOM
// ==========================================

const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');
const ctaButton = document.getElementById('ctaButton');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

// Campos do formulário
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

// Elementos de erro
const errorElements = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError')
};

// ==========================================
// 2. FUNÇÕES DE VALIDAÇÃO
// ==========================================

/**
 * Valida um email usando regex
 * @param {string} email - Email a ser validado
 * @returns {boolean} - True se válido, False caso contrário
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Valida se uma string não está vazia
 * @param {string} value - Valor a ser validado
 * @returns {boolean} - True se não estiver vazio
 */
function isNotEmpty(value) {
    return value.trim().length > 0;
}

/**
 * Valida o comprimento mínimo de uma string
 * @param {string} value - Valor a ser validado
 * @param {number} minLength - Comprimento mínimo
 * @returns {boolean} - True se atender o mínimo
 */
function hasMinLength(value, minLength) {
    return value.trim().length >= minLength;
}

/**
 * Remove mensagens de erro de um campo
 * @param {string} fieldName - Nome do campo
 */
function clearError(fieldName) {
    if (errorElements[fieldName]) {
        errorElements[fieldName].textContent = '';
        errorElements[fieldName].classList.remove('show');
    }
}

/**
 * Exibe mensagem de erro para um campo
 * @param {string} fieldName - Nome do campo
 * @param {string} message - Mensagem de erro
 */
function showError(fieldName, message) {
    if (errorElements[fieldName]) {
        errorElements[fieldName].textContent = message;
        errorElements[fieldName].classList.add('show');
    }
}

/**
 * Limpa todas as mensagens de erro
 */
function clearAllErrors() {
    Object.keys(errorElements).forEach(field => clearError(field));
}

/**
 * Valida um campo individual
 * @param {string} fieldName - Nome do campo
 * @param {string} value - Valor do campo
 * @returns {boolean} - True se válido
 */
function validateField(fieldName, value) {
    clearError(fieldName);

    switch (fieldName) {
        case 'name':
            if (!isNotEmpty(value)) {
                showError('name', 'O nome é obrigatório');
                return false;
            }
            if (!hasMinLength(value, 3)) {
                showError('name', 'O nome deve ter no mínimo 3 caracteres');
                return false;
            }
            return true;

        case 'email':
            if (!isNotEmpty(value)) {
                showError('email', 'O email é obrigatório');
                return false;
            }
            if (!isValidEmail(value)) {
                showError('email', 'Digite um email válido');
                return false;
            }
            return true;

        case 'subject':
            if (!isNotEmpty(value)) {
                showError('subject', 'O assunto é obrigatório');
                return false;
            }
            if (!hasMinLength(value, 5)) {
                showError('subject', 'O assunto deve ter no mínimo 5 caracteres');
                return false;
            }
            return true;

        case 'message':
            if (!isNotEmpty(value)) {
                showError('message', 'A mensagem é obrigatória');
                return false;
            }
            if (!hasMinLength(value, 10)) {
                showError('message', 'A mensagem deve ter no mínimo 10 caracteres');
                return false;
            }
            return true;

        default:
            return false;
    }
}

/**
 * Valida todo o formulário
 * @returns {boolean} - True se válido completamente
 */
function validateForm() {
    clearAllErrors();

    const isNameValid = validateField('name', nameInput.value);
    const isEmailValid = validateField('email', emailInput.value);
    const isSubjectValid = validateField('subject', subjectInput.value);
    const isMessageValid = validateField('message', messageInput.value);

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
}

// ==========================================
// 3. FUNÇÕES DE FEEDBACK
// ==========================================

/**
 * Exibe mensagem de feedback no formulário
 * @param {string} type - 'success' ou 'error'
 * @param {string} message - Mensagem a exibir
 */
function showFeedback(type, message) {
    formFeedback.textContent = message;
    formFeedback.classList.add('show', type);
    
    // Remove as classes após 4 segundos
    setTimeout(() => {
        formFeedback.classList.remove('show');
        setTimeout(() => {
            formFeedback.classList.remove(type);
        }, 300);
    }, 4000);
}

/**
 * Simula o envio do formulário
 * Em um projeto real, enviaria os dados para um servidor
 */
function submitForm(event) {
    event.preventDefault();

    // Valida o formulário
    if (!validateForm()) {
        showFeedback('error', 'Por favor, preencha todos os campos corretamente!');
        return;
    }

    // Desabilita o botão para evitar cliques múltiplos
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    // Simula uma requisição (em produção seria um fetch ou axios)
    setTimeout(() => {
        // Limpa o formulário
        contactForm.reset();
        clearAllErrors();

        // Exibe mensagem de sucesso
        showFeedback('success', '✓ Mensagem enviada com sucesso! Em breve responderei.');

        // Restaura o botão
        submitButton.disabled = false;
        submitButton.textContent = originalText;

        // Log para fins de demonstração
        console.log({
            name: nameInput.value,
            email: emailInput.value,
            subject: subjectInput.value,
            message: messageInput.value,
            timestamp: new Date().toLocaleString('pt-BR')
        });
    }, 1500);
}

// ==========================================
// 4. FUNÇÕES DE NAVEGAÇÃO
// ==========================================

/**
 * Abre/fecha o menu hambúrguer
 */
function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
}

/**
 * Fecha o menu hambúrguer
 */
function closeMenu() {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('active');
}

/**
 * Adiciona evento de clique aos links de navegação
 */
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Fecha o menu ao clicar fora
document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-container')) {
        closeMenu();
    }
});

// ==========================================
// 5. FUNÇÕES DE SCROLL E ANIMAÇÕES
// ==========================================

/**
 * Anima elementos quando entram na viewport
 * Implementa Intersection Observer para performance
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observa elementos com classes específicas
document.querySelectorAll('.project-card, .skill-item, .contact-method').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

/**
 * Efeito de mudança na navbar ao fazer scroll
 */
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// ==========================================
// 6. EVENTOS E INICIALIZAÇÃO
// ==========================================

// Evento do botão CTA (Call To Action)
ctaButton.addEventListener('click', () => {
    const projectsSection = document.getElementById('projects');
    projectsSection.scrollIntoView({ behavior: 'smooth' });
});

// Evento do formulário
contactForm.addEventListener('submit', submitForm);

// Validação em tempo real (valida enquanto o usuário digita)
nameInput.addEventListener('blur', () => validateField('name', nameInput.value));
emailInput.addEventListener('blur', () => validateField('email', emailInput.value));
subjectInput.addEventListener('blur', () => validateField('subject', subjectInput.value));
messageInput.addEventListener('blur', () => validateField('message', messageInput.value));

// Evento do hamburger
hamburger.addEventListener('click', toggleMenu);

/**
 * Inicialização da página
 * Executa quando o DOM está completamente carregado
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Landing Page Marina Silva - Carregada com sucesso!');
    console.log('Programa SCTEC - SENAI/SC LAB365');
    console.log('Desenvolvido com: HTML5, CSS3 e JavaScript puro');
});

// ==========================================
// 7. FUNCIONALIDADES ADICIONAIS
// ==========================================

/**
 * Anima as barras de habilidades quando entram na viewport
 */
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Re-dispara a animação
            const parent = entry.target.parentElement;
            parent.style.animation = 'none';
            setTimeout(() => {
                parent.style.animation = 'slideIn 1s ease';
            }, 10);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

/**
 * Detecta o tema claro/escuro do sistema
 * Pode ser expandido para implementar alternância de tema
 */
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    console.log('Usuário prefere modo escuro');
}

/**
 * Efeito de digitação (opcional, para seções especiais)
 * Exemplo: animar o título principal
 */
function addTypewriterEffect(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    const interval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

// Log de debug para desenvolvimento
window.addEventListener('error', (event) => {
    console.error('Erro detectado:', event.message);
});

// Mensagem no console
console.log(
    '%cLanding Page Marina Silva',
    'color: #6366f1; font-size: 20px; font-weight: bold;'
);
console.log(
    '%cDesenvolvido com JavaScript puro, HTML5 e CSS3',
    'color: #64748b; font-size: 14px;'
);
