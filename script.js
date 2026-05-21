/**
 * Main JavaScript File - Hunter Store
 * Manajemen navigasi, scroll reveal, dan form order.
 */

// Toggle Navigasi Mobile
const setupMobileNav = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');

        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.4s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        burger.classList.toggle('toggle');
    });
};

// Responsif Navbar saat Scroll
const setupNavbarScroll = () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '12px 0';
            navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
        } else {
            navbar.style.padding = '18px 0';
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
        }
    });
};

// Scroll Reveal Animation (Fade-In Ringan)
const setupScrollReveal = () => {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateX(0)';
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.style.opacity = '0';
        
        if (el.classList.contains('slide-in-left')) {
            el.style.transform = 'translateX(-40px)';
        } else if (el.classList.contains('slide-in-right')) {
            el.style.transform = 'translateX(40px)';
        } else {
            el.style.transform = 'translateY(30px)';
        }
        
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
};

// Form Submission & Order Handler
const setupContactForm = () => {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Terima kasih! Permintaan pesanan Anda telah diterima oleh Hunter Store. Kami akan segera menghubungi Anda untuk detail transaksi.');
            form.reset();
        });
    }
};

// Inject Animasi Mobile Nav ke Head
const injectAnimationStyles = () => {
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes navLinkFade {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .toggle .line1 { transform: rotate(-45deg) translate(-5px, 6px); }
        .toggle .line2 { opacity: 0; }
        .toggle .line3 { transform: rotate(45deg) translate(-5px, -6px); }
    `;
    document.head.appendChild(style);
};

// Inisialisasi Aplikasi Web
document.addEventListener('DOMContentLoaded', () => {
    injectAnimationStyles();
    setupMobileNav();
    setupNavbarScroll();
    setupScrollReveal();
    setupContactForm();
});