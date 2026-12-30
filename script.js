const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const yearLabel = document.getElementById('year');

if (yearLabel) {
    yearLabel.textContent = new Date().getFullYear();
}

function updateAcademicPeriod() {
    const periodLabel = document.getElementById('academic-period');
    const statusLabel = document.getElementById('academic-status');
    if (!periodLabel || !statusLabel) return;

    const now = new Date();
    const currentMonth = (now.getFullYear() * 12) + now.getMonth();
    const periodChanges = [
        { month: 2025 * 12 + 1, period: '1º Período' },
        { month: 2025 * 12 + 7, period: '2º Período' },
        { month: 2026 * 12 + 1, period: '3º Período' },
        { month: 2026 * 12 + 7, period: '4º Período' },
        { month: 2027 * 12 + 1, period: '5º Período' },
        { month: 2027 * 12 + 6, period: '6º Período' },
        { month: 2028 * 12 + 1, period: '7º Período' },
        { month: 2028 * 12 + 6, period: '8º Período' }
    ];

    let period = 'Não iniciado';
    periodChanges.forEach((change) => {
        if (currentMonth >= change.month) period = change.period;
    });

    periodLabel.textContent = period;
    statusLabel.textContent = period === '8º Período'
        ? 'Formando em Ciência da Computação · Conclusão 12/2028'
        : '12/2028 Conclusão prevista';
}

updateAcademicPeriod();

function toggleMenu(forceOpen) {
    if (!navLinks || !hamburger) return;

    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', shouldOpen);
    hamburger.setAttribute('aria-expanded', String(shouldOpen));
}

if (hamburger) {
    hamburger.addEventListener('click', () => toggleMenu());
}

document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 760) {
            toggleMenu(false);
        }
    });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
    const scrollPosition = window.scrollY + 140;
    let currentId = '';

    sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
            currentId = section.id;
        }
    });

    navItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('href') === `#${currentId}`);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);

const tabButtons = document.querySelectorAll('.tab');
const tabPanels = document.querySelectorAll('.experience-panel');

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-target');

        tabButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
        tabPanels.forEach((panel) => {
            panel.classList.toggle('hidden', panel.id !== target);
        });
    });
});

const filterButtons = document.querySelectorAll('#projects .filter');
const projectCards = document.querySelectorAll('#projects .project-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        filterButtons.forEach((btn) => {
            const isActive = btn === button;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        projectCards.forEach((card) => {
            const category = card.getAttribute('data-category');
            const isVisible = filter === 'all' || category === filter;
            card.style.display = isVisible ? '' : 'none';
        });
    });
});

const skillButtons = document.querySelectorAll('.skill-pill');
const skillDetails = document.querySelectorAll('.skill-detail');

skillButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-skill');

        skillButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
        skillDetails.forEach((detail) => {
            detail.classList.toggle('hidden', detail.id !== target);
        });
    });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
        navLinks?.classList.remove('open');
        hamburger?.setAttribute('aria-expanded', 'false');
    }
});
