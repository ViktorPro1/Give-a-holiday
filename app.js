document.addEventListener('DOMContentLoaded', () => {
    const shareBtn = document.getElementById('shareBtn');
    const shareMenu = document.getElementById('shareMenu');
    const closeShare = document.getElementById('closeShare');
    const copyLinkBtn = document.getElementById('copyLink');

    const pageUrl = window.location.href;
    const shareText = encodeURIComponent('Перегляньте цю чудову платформу привітань!');

    const socialUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
        twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(pageUrl)}`,
        telegram: `https://telegram.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${shareText}`,
        linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${shareText}`,
        whatsapp: `https://api.whatsapp.com/send?text=${shareText}%20${encodeURIComponent(pageUrl)}`
    };

    shareBtn.addEventListener('click', () => {
        shareMenu.classList.toggle('visible');
        // Оновлення атрибуту aria-expanded для доступності
        const expanded = shareBtn.getAttribute('aria-expanded') === 'true';
        shareBtn.setAttribute('aria-expanded', String(!expanded));
    });

    closeShare.addEventListener('click', () => {
        shareMenu.classList.remove('visible');
        shareBtn.setAttribute('aria-expanded', 'false');
    });

    shareMenu.addEventListener('click', (e) => {
        const target = e.target;
        if (target.tagName === 'A' && target.dataset.share) {
            e.preventDefault();
            const url = socialUrls[target.dataset.share];
            if (url) {
                window.open(url, '_blank', 'width=600,height=400');
            }
        }
    });

    copyLinkBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(pageUrl).then(() => {
            alert('Посилання скопійовано у буфер обміну');
            shareMenu.classList.remove('visible');
            shareBtn.setAttribute('aria-expanded', 'false');
        });
    });
});

// Конфеті ефект — простий генератор
function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const colors = ['#d85c37', '#f2a365', '#b8472a', '#f9c5a6', '#ffe6d4'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.animationDelay = `${Math.random() * 5}s`;
        confetti.style.width = `${Math.random() * 7 + 7}px`;
        confetti.style.height = `${Math.random() * 10 + 6}px`;
        container.appendChild(confetti);
    }
}
createConfetti();

// Логіка відкриття/закриття меню

document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    burgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        burgerBtn.classList.toggle('open');
        burgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Закриття меню при кліку на посилання
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            burgerBtn.classList.remove('open');
            burgerBtn.setAttribute('aria-expanded', false);
        });
    });
});


