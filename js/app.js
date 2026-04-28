/**
 * app.js
 * Lógica principal del portafolio: Efecto Parallax y Detección Móvil
 */

document.addEventListener('DOMContentLoaded', () => {
    const parallaxBg = document.querySelector('.parallax-bg');
    const heroContent = document.querySelector('.hero-content');
    
    // Parámetro para saber si es móvil
    let isMobile = window.innerWidth < 768;

    // Función para manejar el resize
    const handleResize = () => {
        isMobile = window.innerWidth < 768;
        if (isMobile) {
            // Reset transforms en móvil para priorizar rendimiento
            if (parallaxBg) parallaxBg.style.transform = 'translateY(0)';
            if (heroContent) heroContent.style.transform = 'translateY(0)';
        }
    };

    window.addEventListener('resize', handleResize);

    // Función para manejar el parallax en el scroll
    const handleScroll = () => {
        if (!isMobile) {
            const scrollY = window.scrollY;
            
            // Limitamos el parallax solo a la sección visible para no calcular en todo el sitio
            if (scrollY < window.innerHeight) {
                // Movemos el fondo más lento (efecto lejano)
                if (parallaxBg) {
                    parallaxBg.style.transform = `translateY(${scrollY * 0.4}px)`;
                }
                
                // Movemos el contenido un poco más rápido para dar profundidad
                if (heroContent) {
                    heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
                }
            }
        }
    };

    // Usar requestAnimationFrame para un scroll más fluido si es posible,
    // o simplemente escuchar el evento de scroll
    window.addEventListener('scroll', () => {
        requestAnimationFrame(handleScroll);
    });

    // Pequeñas animaciones de entrada (fade-in) para las tarjetas
    const cards = document.querySelectorAll('.custom-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
