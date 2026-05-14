/* ================================================
   PORTFÓLIO PROFISSIONAL - JAVASCRIPT VANILLA
   Sem frameworks, sem libraries externas
   ================================================ */

// ========================
// 1. CONFIGURAÇÕES GERAIS
// ========================

const APP = {
    initialized: false,
    debug: false,
};

// Log helper
const log = (message, data) => {
    if (APP.debug) {
        console.log(`[Portfolio] ${message}`, data || '');
    }
};

// ========================
// 2. INICIALIZAÇÃO
// ========================

document.addEventListener('DOMContentLoaded', () => {
    log('DOM carregado - iniciando aplicação');
    
    initTheme();
    initNav();
    initHeader();
    initHero();
    initSkills();
    initProjects();
    initExperience();
    initForm();
    initParticles();
    initScrollToTop();
    initCursorTracker();
    initIntersectionObserver();
    
    APP.initialized = true;
    log('Aplicação inicializada com sucesso');
});

// ========================
// 3. SISTEMA DE TEMA (Dark/Light Mode)
// ========================

function initTheme() {
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    
    // Verificar preferência salva
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    // Aplicar tema
    function setTheme(theme) {
        if (theme === 'light') {
            html.setAttribute('data-theme', 'light');
        } else {
            html.removeAttribute('data-theme');
        }
        localStorage.setItem('portfolio-theme', theme);
        log(`Tema alterado para: ${theme}`);
    }
    
    setTheme(initialTheme);
    
    // Toggle ao clicar no botão
    themeToggle?.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    // Escutar mudanças de preferência do sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!savedTheme) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// ========================
// 4. NAVEGAÇÃO E MENU HAMBÚRGUER
// ========================

function initNav() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Toggle menu
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav?.classList.toggle('active');
        
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        
        log('Menu hambúrguer toggled');
    });
    
    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            nav?.classList.remove('active');
            hamburger?.setAttribute('aria-expanded', 'false');
        });
    });
}

// ========================
// 5. HEADER COM SHRINK AO ROLAR
// ========================

function initHeader() {
    const header = document.getElementById('header');
    let lastScrollY = 0;
    
    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        
        if (lastScrollY > 50) {
            header?.classList.add('shrink');
        } else {
            header?.classList.remove('shrink');
        }
        
        updateActiveNavLink();
    });
    
    // Atualizar link ativo conforme seção visível
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (lastScrollY >= sectionTop - 200 && lastScrollY < sectionTop + sectionHeight - 200) {
                document.querySelectorAll('.nav__link').forEach(link => {
                    link.classList.remove('active');
                });
                
                const activeLink = document.querySelector(`.nav__link[data-section="${section.id}"]`);
                activeLink?.classList.add('active');
            }
        });
    }
}

// ========================
// 6. SEÇÃO HERO - TYPEWRITER EFFECT
// ========================

function initHero() {
    const typewriter = document.getElementById('typewriter');
    
    if (!typewriter) return;
    
    const titles = [
        'Estudante',
        'SESI',
        'SENAI'
    ];
    
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isWaiting = false;
    
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const waitTime = 2000;
    
    function typeEffect() {
        if (isWaiting) return;
        
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                setTimeout(typeEffect, 500);
                return;
            }
        } else {
            typewriter.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentTitle.length) {
                isDeleting = true;
                isWaiting = true;
                setTimeout(() => {
                    isWaiting = false;
                    typeEffect();
                }, waitTime);
                return;
            }
        }
        
        const speed = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(typeEffect, speed);
    }
    
    typeEffect();
    log('Typewriter effect iniciado');
}

// ========================
// 7. INTERSECTION OBSERVER PARA ANIMAÇÕES
// ========================

function initIntersectionObserver() {
    // Observar skills
    observeSkills();
    
    // Observar timeline
    observeTimeline();
    
    // Observar elementos genéricos com data-animate
    observeAnimatedElements();
}

function observeSkills() {
    const skillsSection = document.getElementById('skills');
    
    if (!skillsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateSkillBars();
                entry.target.dataset.animated = 'true';
                observer.unobserve(entry.target);
                log('Skills animadas ao entrar na viewport');
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(skillsSection);
}

function animateSkillBars() {
    const progressBars = document.querySelectorAll('.skill__progress');
    
    progressBars.forEach(bar => {
        const target = parseInt(bar.getAttribute('data-target'));
        let current = 0;
        const increment = target / 20;
        
        const interval = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            
            bar.style.width = current + '%';
        }, 30);
    });
}

function observeTimeline() {
    const timelineItems = document.querySelectorAll('.timeline__item');
    
    if (timelineItems.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach(item => observer.observe(item));
}

function observeAnimatedElements() {
    const elements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// ========================
// 8. FILTRO DE PROJETOS
// ========================

function initProjects() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Atualizar botões ativos
            filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
            btn.classList.add('filter-btn--active');
            
            // Filtrar cards com fade
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = '';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
            
            log(`Projetos filtrados por: ${filter}`);
        });
    });
    
    // Aplicar estilos de transição
    projectCards.forEach(card => {
        card.style.transition = 'opacity 0.3s ease-out';
        card.style.opacity = '1';
    });
}

// ========================
// 9. FORMULÁRIO DE CONTATO
// ========================

function initForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    const inputs = form.querySelectorAll('.form-input');
    
    // Validação em tempo real
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => validateField(input));
    });
    
    // Envio de formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            submitForm(form);
        }
    });
}

function validateField(field) {
    const errorElement = document.getElementById(field.name + 'Error');
    let isValid = true;
    let errorMessage = '';
    
    // Validação de campo vazio
    if (field.value.trim() === '') {
        isValid = false;
        errorMessage = 'Este campo é obrigatório';
    }
    
    // Validação específica por tipo
    if (field.type === 'email' && field.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Digite um email válido';
        }
    }
    
    // Validação de mensagem mínima
    if (field.name === 'message' && field.value.trim().length < 10) {
        if (field.value.trim() !== '') {
            isValid = false;
            errorMessage = 'A mensagem deve ter pelo menos 10 caracteres';
        }
    }
    
    // Atualizar UI
    if (isValid) {
        field.classList.remove('error');
        field.classList.add('success');
        if (errorElement) errorElement.textContent = '';
    } else {
        field.classList.remove('success');
        field.classList.add('error');
        if (errorElement) errorElement.textContent = errorMessage;
    }
    
    return isValid;
}

function submitForm(form) {
    const feedback = document.getElementById('formFeedback');
    
    // Simular envio (em produção, usar fetch API)
    feedback.className = 'form-feedback success';
    feedback.textContent = '✓ Mensagem enviada com sucesso! Obrigado pelo contato.';
    
    // Resetar formulário
    setTimeout(() => {
        form.reset();
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.remove('error', 'success');
        });
        feedback.textContent = '';
    }, 3000);
    
    log('Formulário enviado com sucesso');
}

// ========================
// 10. CANVAS COM PARTÍCULAS
// ========================

function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 80;
    
    // Redimensionar canvas
    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Classe Particle
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.size = Math.random() * 3 + 1;
            this.opacity = Math.random() * 0.5 + 0.3;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce nas bordas
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        
        draw() {
            ctx.fillStyle = `rgba(124, 58, 237, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Criar partículas
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Conectar partículas próximas
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.strokeStyle = `rgba(124, 58, 237, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animação
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        drawConnections();
        
        requestAnimationFrame(animate);
    }
    
    animate();
    log('Partículas animadas iniciadas');
}

// ========================
// 11. CURSOR PERSONALIZADO
// ========================

function initCursorTracker() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-tracker';
    document.body.appendChild(cursor);
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Ativar cursor ao hover em elementos clickáveis
    const clickableElements = document.querySelectorAll('a, button, [role="button"], input, textarea, .clickable');
    
    clickableElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
    
    // Usar cursor nativo em mobile
    if (window.matchMedia('(max-width: 768px)').matches) {
        cursor.style.display = 'none';
    }
    
    log('Cursor personalizado ativado');
}

// ========================
// 12. LAZY LOADING DE IMAGENS
// ========================

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                    log(`Imagem carregada: ${img.src}`);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores antigos
        images.forEach(img => {
            img.src = img.getAttribute('data-src');
        });
    }
}

// ========================
// 13. SCROLL SUAVE PARA O TOPO
// ========================

function initScrollToTop() {
    const btn = document.getElementById('scrollToTop');
    
    if (!btn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Também escutar no hero scroll indicator
    const heroIndicator = document.querySelector('.hero__scroll-indicator');
    heroIndicator?.addEventListener('click', () => {
        const about = document.getElementById('about');
        about?.scrollIntoView({ behavior: 'smooth' });
    });
}

// ========================
// 14. LAZY LOADING COM CANVAS
// ========================

function lazyLoadCanvas() {
    const canvases = document.querySelectorAll('canvas[data-render-on-view]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.rendered) {
                // Renderizar canvas aqui
                entry.target.dataset.rendered = 'true';
            }
        });
    });
    
    canvases.forEach(canvas => observer.observe(canvas));
}

// ========================
// 15. PERFORMANCE OPTIMIZATION
// ========================

// Debounce para eventos de scroll/resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle para eventos frequentes
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================
// 16. SMOOTHSCROLL POLYFILL
// ========================

function initSmoothScroll() {
    if (!('scrollBehavior' in document.documentElement.style)) {
        // Polyfill para navegadores sem suporte a scroll suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'auto' });
                }
            });
        });
    }
}

// ========================
// 17. SERVICE WORKER (OPCIONAL)
// ========================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        // Descomente para usar SW
        // navigator.serviceWorker.register('sw.js').then(reg => {
        //     log('Service Worker registrado', reg);
        // });
    }
}

// ========================
// 18. UTILITIES - HELPERS
// ========================

// Detectar suporte a features
const SUPPORT = {
    cssGrid: CSS.supports('display', 'grid'),
    cssFlexbox: CSS.supports('display', 'flex'),
    webp: detectWebP(),
    localStorage: checkLocalStorage(),
    indexedDB: 'indexedDB' in window,
};

function detectWebP() {
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('image/webp') === 5;
}

function checkLocalStorage() {
    try {
        const test = '__test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        return false;
    }
}

log('Suporte a features detectado', SUPPORT);

// ========================
// 19. EFEITOS DE MOUSE
// ========================

function initMouseEffects() {
    // Parallax ao hover em cards
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// Chamar após inicialização
setTimeout(() => {
    initMouseEffects();
}, 500);

// ========================
// 20. ANALYTICS BÁSICO (OPCIONAL)
// ========================

function trackEvent(eventName, eventData) {
    // Implementar com GA ou similar
    log(`Evento: ${eventName}`, eventData);
}

// Rastrear cliques em links externos
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        const href = e.target.href;
        if (href.includes('http') && !href.includes(window.location.hostname)) {
            trackEvent('external_link_click', { url: href });
        }
    }
});

// ========================
// 21. MODO DEBUG
// ========================

// Ativar debug no console: window.enablePortfolioDebug()
window.enablePortfolioDebug = () => {
    APP.debug = true;
    console.log('%cPortfolio Debug Mode Ativado', 'color: #7C3AED; font-weight: bold; font-size: 14px;');
};

// ========================
// EXPORT PARA TESTES
// ========================

// Se estiver usando modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        debounce,
        throttle,
        validateField,
        initTheme,
        log
    };
}
