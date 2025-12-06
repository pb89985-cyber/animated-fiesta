document.addEventListener('DOMContentLoaded', () => {
    // 1. Nawigacja i Menu Burger
    const navSlide = () => {
        const burger = document.querySelector('.burger');
        const nav = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-links li');

        burger.addEventListener('click', () => {
            // Przełączanie menu
            nav.classList.toggle('nav-active');
            
            // Animacja linków
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Animacja Burgera
            burger.classList.toggle('toggle');
        });

        // Zamknięcie menu po kliknięciu linka (dla mobilnych)
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                    navLinks.forEach(link => link.style.animation = '');
                }
            });
        });
    }

    // 2. Animacja Sekcji przy Scrollowaniu (Intersection Observer)
    const animateOnScroll = () => {
        const sections = document.querySelectorAll('.section-content');

        const options = {
            root: null, // viewport
            threshold: 0.2, // Sekcja jest widoczna w 20%
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animationType = element.getAttribute('data-animate');
                    
                    // Dodanie klasy 'animate' oraz specyficznej klasy animacji
                    element.classList.add('animate', animationType); 
                    observer.unobserve(element); // Przestajemy obserwować, animacja wykona się tylko raz
                }
            });
        }, options);

        sections.forEach(section => {
            observer.observe(section);
        });
    };

    // 3. Zmiana tła paska nawigacyjnego przy scrollowaniu
    const navBackgroundChange = () => {
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                // Po przewinięciu tło jest bardziej solidne
                navbar.style.backgroundColor = 'var(--dark-bg)';
                navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.5)';
            } else {
                // Na górze strony tło jest lekko przezroczyste
                navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.9)';
                navbar.style.boxShadow = 'none';
            }
        });
    };


    // Uruchomienie wszystkich funkcji
    navSlide();
    animateOnScroll();
    navBackgroundChange();
});

// Dodatkowa animacja dla linków w menu mobilnym
// Zgodna z CSS Media Query
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
@keyframes navLinkFade {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0px);
    }
}
`;
document.head.appendChild(styleSheet);