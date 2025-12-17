// Preloader
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.querySelector('.preloader');
    const body = document.body;
    
    // Desativa scroll durante o preloader
    body.style.overflow = 'hidden';
    
    // Simula carregamento
    setTimeout(() => {
        preloader.classList.add('loaded');
        
        // Reativa scroll após animação
        setTimeout(() => {
            body.style.overflow = '';
            preloader.style.display = 'none';
        }, 500);
    }, 2000);
    
    // Efeito de partículas no hero
    createParticles();
    
    // Menu Mobile
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        if (mobileMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    });
    
    // Fecha menu ao clicar em links
    document.querySelectorAll('.mobile-nav-item').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            body.style.overflow = '';
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Back to top button
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Back to top
    const backToTop = document.getElementById('backToTop');
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Contador de estatísticas
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const startCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            
            let current = 0;
            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(counter);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    };
    
    // Observador para iniciar contadores quando visíveis
    const observerOptions = {
        threshold: 0.5
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-item').forEach(item => {
        statsObserver.observe(item);
    });
    
    // Player de vídeo
    const demoVideo = document.getElementById('demoVideo');
    const playBtn = document.getElementById('playBtn');
    const playIcon = playBtn?.querySelector('i');
    
    if (demoVideo && playBtn) {
        playBtn.addEventListener('click', () => {
            if (demoVideo.paused) {
                demoVideo.play();
                playIcon.classList.remove('fa-play');
                playIcon.classList.add('fa-pause');
            } else {
                demoVideo.pause();
                playIcon.classList.remove('fa-pause');
                playIcon.classList.add('fa-play');
            }
        });
        
        // Atualiza ícone quando vídeo termina
        demoVideo.addEventListener('ended', () => {
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        });
        
        // Atualiza barra de progresso
        demoVideo.addEventListener('timeupdate', () => {
            const progress = demoVideo.currentTime / demoVideo.duration;
            document.querySelector('.progress').style.width = `${progress * 100}%`;
        });
    }
    
    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Validação
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const servico = document.getElementById('servico').value;
            
            if (!nome || !email || !servico) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            // Validação de e-mail
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            // Animação de envio
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalContent = submitBtn.innerHTML;
            
            submitBtn.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                <span>Enviando...</span>
            `;
            submitBtn.disabled = true;
            
            // Simulação de envio (substituir por API real)
            setTimeout(() => {
                // Sucesso
                submitBtn.innerHTML = `
                    <i class="fas fa-check"></i>
                    <span>Enviado!</span>
                `;
                submitBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
                
                // Reset após 2 segundos
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalContent;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    
                    // Mostra confirmação
                    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                }, 2000);
            }, 1500);
        });
    }
    
    // Função para mostrar notificações
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Remove após 5 segundos
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    // Animações ao scroll
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observa elementos para animação
    document.querySelectorAll('.servico-card, .diferencial-card, .plano-card, .beneficio-item').forEach(el => {
        scrollObserver.observe(el);
    });
    
    // Atualiza ano no footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Otimização para mobile
    if ('ontouchstart' in window || navigator.maxTouchPoints) {
        // Pausa vídeo hero quando não visível para economizar bateria
        const heroVideo = document.querySelector('.hero-video');
        
        if (heroVideo) {
            heroVideo.setAttribute('playsinline', '');
            heroVideo.setAttribute('muted', '');
            heroVideo.setAttribute('autoplay', '');
            
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    heroVideo.pause();
                } else {
                    heroVideo.play().catch(() => {
                        // Auto-play bloqueado, não faz nada
                    });
                }
            });
        }
    }
});

// Função para criar partículas no hero
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Posição aleatória
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Tamanho aleatório
        const size = Math.random() * 3 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Opacidade aleatória
        particle.style.opacity = Math.random() * 0.3 + 0.1;
        
        // Animação
        const duration = Math.random() * 20 + 10;
        particle.style.animation = `float ${duration}s linear infinite`;
        
        particlesContainer.appendChild(particle);
    }
}

// Adiciona estilos CSS para partículas e notificações
const style = document.createElement('style');
style.textContent = `
    .particle {
        position: absolute;
        background: var(--accent);
        border-radius: 50%;
        pointer-events: none;
    }
    
    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-light);
        color: var(--white);
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        border: 1px solid rgba(0, 212, 255, 0.2);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    }
    
    .notification.success {
        border-left: 4px solid #10B981;
    }
    
    .notification.error {
        border-left: 4px solid #EF4444;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification i {
        font-size: 1.25rem;
    }
    
    .notification.success i {
        color: #10B981;
    }
    
    .notification.error i {
        color: #EF4444;
    }
    
    .fade-out {
        animation: fadeOut 0.3s ease forwards;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);