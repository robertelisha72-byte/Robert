// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loader').classList.add('hidden');
    }, 500);
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    document.querySelector('.Bariki').classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MENU HAMBURGER =====
document.querySelector('.hamburger')?.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
});

// ===== ANIMATION SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== STATS COUNTER =====
function animateStats() {
    document.querySelectorAll('.stat-num').forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let count = 0;
        const increment = target / 100;
        const updateCount = () => {
            if (count < target) {
                count += increment;
                stat.textContent = Math.ceil(count);
                setTimeout(updateCount, 20);
            } else {
                stat.textContent = target;
            }
        };
        updateCount();
    });
}

// ===== FAQ =====
document.querySelectorAll('.Lumoo-question').forEach(q => {
    q.addEventListener('click', () => {
        q.parentElement.classList.toggle('active');
    });
});

// ===== PORTFOLIO FILTER =====
function filterPortfolio(cat) {
    document.querySelectorAll('.portfolio-item').forEach(item => {
        if (cat === 'all' || item.dataset.cat === cat) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ===== NOTIFICATION =====
function showNotif(msg) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position:fixed;top:100px;right:30px;background:var(--degrade);
        color:var(--noir);padding:20px 30px;border-radius:10px;
        font-weight:700;z-index:9999;animation:slideIn 0.4s;
    `;
    notif.textContent = msg;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// ===== FORM SUBMIT =====
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotif('Envoyé avec succès!');
        form.reset();
    });
});