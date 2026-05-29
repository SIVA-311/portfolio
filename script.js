// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Smooth scrolling and active nav highlighting
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    let current = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link, .btn-primary, .btn-outline').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#') && href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        }
    });
});

// SEND MESSAGE BUTTON
const sendMessageBtn = document.getElementById('sendMessageBtn');
if (sendMessageBtn) {
    sendMessageBtn.addEventListener('click', function() {
        const email = 'sivaamart7@gmail.com';
        const subject = encodeURIComponent('Portfolio Inquiry - Siva M');
        const body = encodeURIComponent(
            'Hello Siva,\n\n' +
            'I came across your portfolio and would like to connect with you.\n\n' +
            'Please let me know your availability for a conversation.\n\n' +
            'Best regards,\n' +
            '[Your Name]'
        );
        
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    });
}

// Update footer year
const footerYear = document.querySelector('.footer-container p');
if (footerYear) {
    footerYear.innerHTML = `SIVA M © ${new Date().getFullYear()} · SOFTWARE DEVELOPER · NAGERCOIL, INDIA`;
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.padding = '0.8rem 0';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.padding = '1rem 0';
    }
});

console.log('✅ Portfolio loaded!');