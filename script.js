/* ========================
   FORCE SCROLL TO TOP
   ======================== */
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

/* ========================
   LOADER (dipercepat sedikit & halus)
   ======================== */
const loaderEl   = document.getElementById('loader');
const loaderText = document.getElementById('loaderText');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const words = ['Hello.', 'Welcome.', 'To My.', 'Portfolio.'];
let wi = 0;

function finishLoader() {
    if (!loaderEl) return;
    if (prefersReducedMotion) {
        window.__srLoaderOpened = true;
        window.dispatchEvent(new CustomEvent('sr:loader-opening'));
        loaderEl.classList.add('hide');
        startCounters();
        return;
    }
    loaderEl.classList.add('curtain-in');
    setTimeout(() => {
        loaderEl.classList.add('curtain-out');
        window.__srLoaderOpened = true;
        window.dispatchEvent(new CustomEvent('sr:loader-opening'));
        setTimeout(() => {
            loaderEl.classList.add('hide');
            startCounters();
        }, 440);
    }, 400);
}

function cycleWord() {
    if (!loaderText || !loaderEl) return;
    loaderText.classList.add('fade-out');
    setTimeout(() => {
        wi++;
        if (wi < words.length) {
            loaderText.textContent = words[wi];
            loaderText.classList.remove('fade-out');
            setTimeout(cycleWord, wi === words.length - 1 ? 500 : 340);
        } else {
            finishLoader();
        }
    }, 140);
}

if (prefersReducedMotion) {
    setTimeout(finishLoader, 300);
} else {
    setTimeout(cycleWord, 360);
}


/* ========================
   HERO CANVAS - grid + floating boxes
   ======================== */
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas ? canvas.getContext('2d') : null;
let boxes    = [];

function resizeCanvas() {
    if (!canvas) return;
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnBox() {
    if (!canvas) return;
    const size = Math.random() * 60 + 20;
    boxes.push({
        x:       Math.random() * canvas.width,
        y:       canvas.height + size,
        size,
        speed:   Math.random() * 0.8 + 0.6,
        rot:     Math.random() * Math.PI,
        rotS:    (Math.random() - 0.5) * 0.012,
        alpha:   0,
        life:    0,
        maxLife: Math.random() * 500 + 300,
    });
}

function drawCanvas() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';

    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 1;
    const gSize = 60;
    for (let x = 0; x < canvas.width; x += gSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    if (!prefersReducedMotion) {
        boxes = boxes.filter(b => b.life < b.maxLife);
        boxes.forEach(b => {
            b.y   -= b.speed;
            b.rot += b.rotS;
            b.life++;
            const progress = b.life / b.maxLife;
            b.alpha = (progress < 0.1 ? progress / 0.1 : progress > 0.85 ? (1 - progress) / 0.15 : 1) * 0.5;

            ctx.save();
            ctx.translate(b.x + b.size / 2, b.y + b.size / 2);
            ctx.rotate(b.rot);
            ctx.globalAlpha = b.alpha;
            ctx.strokeStyle = dark ? '#c8ff00' : '#0066ff';
            ctx.lineWidth   = 1;
            ctx.strokeRect(-b.size / 2, -b.size / 2, b.size, b.size);
            ctx.restore();
        });

        if (Math.random() < 0.07) spawnBox();
        requestAnimationFrame(drawCanvas);
    }
}

if (canvas && !prefersReducedMotion) {
    for (let i = 0; i < 15; i++) {
        spawnBox();
        boxes[boxes.length - 1].y = Math.random() * canvas.height;
    }
}
drawCanvas();


/* ========================
   MARQUEE - pause on hover
   ======================== */
const nameInner = document.getElementById('heroNameInner');
if (nameInner) {
    nameInner.addEventListener('mouseenter', () => nameInner.style.animationPlayState = 'paused');
    nameInner.addEventListener('mouseleave', () => nameInner.style.animationPlayState = 'running');
}


/* ========================
   ROLE TEXT ROTATOR
   ======================== */
const roleText = document.getElementById('roleText');
if (roleText) {
    const roles = ['UI/UX Designer', 'Graphic Designer', 'Web Developer', 'Social Media Specialist'];
    let roleIdx = 0;
    setInterval(() => {
        roleText.classList.add('fade-out');
        setTimeout(() => {
            roleIdx = (roleIdx + 1) % roles.length;
            roleText.textContent = roles[roleIdx];
            roleText.classList.remove('fade-out');
            roleText.classList.add('fade-in');
            setTimeout(() => roleText.classList.remove('fade-in'), 50);
        }, 400);
    }, 3000);
}


/* ========================
   FRAMER NAVBAR — SLIDING PILLS, SPOTLIGHT & SCROLL SPY
   ======================== */
const headerEl     = document.getElementById('header');
const navInnerEl   = document.getElementById('navInner');
const navLinksWrap = document.getElementById('navLinksWrap');
const navActivePill = document.getElementById('navActivePill');
const navHoverPill  = document.getElementById('navHoverPill');
const sections      = Array.from(document.querySelectorAll('section[id], footer[id]'));
const navLinks      = Array.from(document.querySelectorAll('.nav-links a'));
const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-menu a'));

// Subtle cursor-tracking radial sheen inside navbar
if (navInnerEl) {
    navInnerEl.addEventListener('mousemove', (e) => {
        const rect = navInnerEl.getBoundingClientRect();
        navInnerEl.style.setProperty('--nav-mx', `${e.clientX - rect.left}px`);
        navInnerEl.style.setProperty('--nav-my', `${e.clientY - rect.top}px`);
    });
}

function positionNavPill(pillEl, targetLink) {
    if (!pillEl || !navLinksWrap || !targetLink) return;
    const wrapRect = navLinksWrap.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    if (linkRect.width === 0) return;
    const left = linkRect.left - wrapRect.left;
    pillEl.style.width = `${linkRect.width}px`;
    pillEl.style.transform = `translateX(${left}px)`;
    pillEl.style.opacity = '1';
}

function setActiveNavById(sectionId) {
    let activeLink = null;
    navLinks.forEach((a) => {
        const match = sectionId && a.getAttribute('href') === '#' + sectionId;
        a.classList.toggle('active', Boolean(match));
        if (match) activeLink = a;
    });
    mobileNavLinks.forEach((a) => {
        const match = sectionId && a.getAttribute('href') === '#' + sectionId;
        a.classList.toggle('active', Boolean(match));
    });

    if (navActivePill) {
        if (activeLink) {
            positionNavPill(navActivePill, activeLink);
        } else {
            navActivePill.style.opacity = '0';
        }
    }
}

// Framer hover ghost pill glide
navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
        positionNavPill(navHoverPill, link);
    });
    link.addEventListener('click', () => {
        const id = (link.getAttribute('href') || '').replace('#', '');
        if (id) setActiveNavById(id);
    });
});

if (navLinksWrap && navHoverPill) {
    navLinksWrap.addEventListener('mouseleave', () => {
        navHoverPill.style.opacity = '0';
    });
}

// Accurate scroll-spy + header scrolled morph
let navScrollTicking = false;
function updateNavbarOnScroll() {
    navScrollTicking = false;
    const scrollY = window.scrollY;

    if (headerEl) {
        headerEl.classList.toggle('scrolled', scrollY > 32);
    }

    // If still in top hero area, hide active section pill
    const hero = document.getElementById('home');
    if (hero && scrollY < hero.offsetHeight * 0.55) {
        setActiveNavById('');
        return;
    }

    const probeY = scrollY + window.innerHeight * 0.35;
    let currentId = '';
    for (const sec of sections) {
        if (sec.id === 'home') continue;
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (probeY >= top && probeY < bottom) {
            currentId = sec.id;
            break;
        }
    }

    // Near bottom of page -> highlight Contact (Framer footer)
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 120) {
        currentId = 'contact';
    }

    if (currentId) {
        setActiveNavById(currentId);
    }
}

window.addEventListener('scroll', () => {
    if (!navScrollTicking) {
        navScrollTicking = true;
        requestAnimationFrame(updateNavbarOnScroll);
    }
}, { passive: true });

window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-links a.active');
    if (active) positionNavPill(navActivePill, active);
});

if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
        const active = document.querySelector('.nav-links a.active');
        if (active) positionNavPill(navActivePill, active);
    });
}

updateNavbarOnScroll();


/* ========================
   THEME TOGGLE — SVG sun/moon
   ======================== */
const themeBtn  = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');

// Load saved theme, default dark
const savedTheme = localStorage.getItem('sr-theme') || 'dark';
let isDark = savedTheme === 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

const SVG_SUN = `
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1"    x2="12"    y2="3"/>
    <line x1="12" y1="21"   x2="12"    y2="23"/>
    <line x1="4.22" y1="4.22"  x2="5.64"  y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12"    x2="3"     y2="12"/>
    <line x1="21" y1="12"   x2="23"    y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64"  y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
`;

const SVG_MOON = `
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
`;

function setThemeIcon() {
    if (themeIcon) {
        themeIcon.innerHTML = isDark ? SVG_SUN : SVG_MOON;
    }
}
setThemeIcon();

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        const theme = isDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('sr-theme', theme);
        setThemeIcon();
    });
}


/* ========================
   HAMBURGER / MOBILE MENU
   ======================== */
const hamBtn     = document.getElementById('hamBtn');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu(force) {
    const isOpen = force !== undefined ? force : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    hamBtn.setAttribute('aria-expanded', String(isOpen));
    const spans = hamBtn.querySelectorAll('span');
    if (isOpen) {
        spans[0].style.transform = 'translateY(6px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[1].style.transform = 'scaleX(0)';
        spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[1].style.transform = '';
        spans[2].style.transform = '';
    }
}

hamBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleMenu();
});

mobileMenu.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const href = a.getAttribute('href');
        toggleMenu(false);
        setTimeout(function() {
            const target = document.querySelector(href);
            if (target) {
                const top = target.getBoundingClientRect().top + window.pageYOffset - 20;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        }, 200);
    });
});

document.addEventListener('click', function(e) {
    if (mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !hamBtn.contains(e.target)) {
        toggleMenu(false);
    }
});


/* ========================
   CV MODAL (OPEN / CLOSE / PRINT)
   ======================== */
const cvModal         = document.getElementById('cvModal');
const openCvBtn       = document.getElementById('openCvBtn');
const openCvBtnMobile = document.getElementById('openCvBtnMobile');
const closeCvBtn      = document.getElementById('closeCvBtn');
const printCvBtn      = document.getElementById('printCvBtn');

function openCvModal() {
    if (!cvModal) return;
    toggleMenu(false);
    cvModal.classList.add('open');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('open');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

if (openCvBtn) openCvBtn.addEventListener('click', openCvModal);
if (openCvBtnMobile) openCvBtnMobile.addEventListener('click', openCvModal);
if (closeCvBtn) closeCvBtn.addEventListener('click', closeCvModal);
if (printCvBtn) printCvBtn.addEventListener('click', () => window.print());

/* ========================
   FOOTER — COPY EMAIL
   ======================== */
const copyEmailBtn   = document.getElementById('copyEmailBtn');
const copyEmailLabel = document.getElementById('copyEmailLabel');

if (copyEmailBtn) {
    let copyTimer = null;
    copyEmailBtn.addEventListener('click', () => {
        const email = copyEmailBtn.dataset.email || 'shrl.rmdn23@gmail.com';
        const iconDefault = copyEmailBtn.querySelector('.copy-icon--default');
        const iconCheck   = copyEmailBtn.querySelector('.copy-icon--check');

        const showCopied = () => {
            copyEmailBtn.classList.add('copied');
            if (copyEmailLabel) copyEmailLabel.textContent = 'Email Tersalin!';
            if (iconDefault) iconDefault.style.display = 'none';
            if (iconCheck) iconCheck.style.display = '';
            clearTimeout(copyTimer);
            copyTimer = setTimeout(() => {
                copyEmailBtn.classList.remove('copied');
                if (copyEmailLabel) copyEmailLabel.textContent = 'Salin Email';
                if (iconDefault) iconDefault.style.display = '';
                if (iconCheck) iconCheck.style.display = 'none';
            }, 2400);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
        } else {
            showCopied();
        }
    });
}

if (cvModal) {
    cvModal.addEventListener('click', (e) => {
        if (e.target === cvModal) closeCvModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal && cvModal.classList.contains('open')) {
        closeCvModal();
    }
});


/* ========================
   STAT COUNTERS
   ======================== */
function startCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = +el.dataset.target;
        let cur = 0;
        const step = target / 50;
        const t = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            el.textContent = Math.ceil(cur);
        }, 30);
    });
}


/* ========================
   CONTACT FORM (validasi + inline feedback ala Arc UI)
   ======================== */
const contactFormEl = document.getElementById('contactForm');
const formSuccessEl = document.getElementById('formSuccess');

if (contactFormEl) {
    contactFormEl.addEventListener('submit', function (e) {
        e.preventDefault();
        const n  = document.getElementById('fname').value.trim();
        const em = document.getElementById('femail').value.trim();
        const m  = document.getElementById('fmsg').value.trim();
        let ok = true;

        document.getElementById('e-name').textContent  = !n  ? (ok = false, 'Nama wajib diisi') : '';
        if (!em) {
            document.getElementById('e-email').textContent = 'Email wajib diisi'; ok = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
            document.getElementById('e-email').textContent = 'Format email tidak valid'; ok = false;
        } else {
            document.getElementById('e-email').textContent = '';
        }
        document.getElementById('e-msg').textContent = !m ? (ok = false, 'Pesan wajib diisi') : '';

        if (ok) {
            this.reset();
            if (formSuccessEl) {
                formSuccessEl.textContent = 'Pesan berhasil dikirim. Terima kasih telah menghubungi saya!';
                formSuccessEl.classList.add('visible');
                setTimeout(() => {
                    formSuccessEl.classList.remove('visible');
                }, 5000);
            }
        }
    });
}

/* ========================
   HIRE ME — MAGNET EFFECT
   Tombol bergerak mengikuti cursor seperti magnet,
   kembali ke posisi semula saat cursor keluar.
   ======================== */
(function () {
    const btn = document.querySelector('.circle-btn.liquid-btn');
    if (!btn) return;

    const wrapper = btn.closest('.manifesto-btn-wrapper') || btn.parentElement;

    // Kekuatan tarikan magnet (0–1, makin besar makin kuat)
    const STRENGTH = 0.42;
    // Radius area aktif magnet (px dari pusat tombol)
    const RADIUS = 120;

    let animId = null;
    let curX = 0, curY = 0;   // posisi target
    let posX = 0, posY = 0;   // posisi saat ini (lerp)

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
        posX = lerp(posX, curX, 0.12);
        posY = lerp(posY, curY, 0.12);

        btn.style.transform = `translate(${posX}px, ${posY}px)`;

        // Hentikan animasi jika sudah sangat dekat dengan target
        if (Math.abs(posX - curX) < 0.01 && Math.abs(posY - curY) < 0.01) {
            posX = curX; posY = curY;
            btn.style.transform = `translate(${posX}px, ${posY}px)`;
            cancelAnimationFrame(animId);
            animId = null;
            return;
        }
        animId = requestAnimationFrame(animate);
    }

    function startAnim() {
        if (!animId) animId = requestAnimationFrame(animate);
    }

    // Gunakan area wrapper yang lebih besar sebagai zona magnet
    document.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const btnCX = rect.left + rect.width / 2;
        const btnCY = rect.top + rect.height / 2;

        const dx = e.clientX - btnCX;
        const dy = e.clientY - btnCY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < RADIUS) {
            // Di dalam zona magnet → tarik
            const pull = (1 - dist / RADIUS) * STRENGTH;
            curX = dx * pull * 1.8;
            curY = dy * pull * 1.8;
        } else {
            // Di luar zona magnet → kembalikan
            curX = 0;
            curY = 0;
        }
        startAnim();
    });

    // Pastikan kembali ke posisi awal kalau cursor hilang dari window
    document.addEventListener('mouseleave', () => {
        curX = 0; curY = 0;
        startAnim();
    });
})();

/* ========================
   TEXT SCRAMBLE ON SCROLL (dari #about ke bawah)
   ======================== */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&!?';

    function scrambleText(el, duration = 680) {
        const original = el.dataset.original || el.textContent;
        el.dataset.original = original;

        const totalFrames = Math.max(1, Math.floor(duration / 36));
        let frame = 0;

        const interval = setInterval(() => {
            const progress = frame / totalFrames;
            const eased = 1 - Math.pow(1 - progress, 2);
            const revealCount = Math.floor(eased * original.length);

            let out = '';
            for (let i = 0; i < original.length; i++) {
                const ch = original[i];
                if (ch === ' ' || ch === '\n' || ch === '.' || ch === ',' || ch === '-') {
                    out += ch;
                } else if (i < revealCount) {
                    out += ch;
                } else {
                    out += POOL[Math.floor(Math.random() * POOL.length)];
                }
            }

            el.textContent = out;
            frame++;

            if (frame >= totalFrames) {
                clearInterval(interval);
                el.textContent = original;
            }
        }, 36);
    }

    const targets = document.querySelectorAll('.manifesto-title, .sec-heading, .work-title');
    if (!targets.length) return;

    const scrambleObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.dataset.scrambled) {
                entry.target.dataset.scrambled = 'true';
                scrambleText(entry.target, 680);
                scrambleObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.35 });

    targets.forEach((el) => scrambleObs.observe(el));
})();

/* ========================
   PROJECT TERPILIH - FILTER & DETAIL MODAL
   ======================== */
(function () {
    const filterBtns   = document.querySelectorAll('.proj-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const countEl      = document.getElementById('projectCount');
    const emptyEl      = document.getElementById('projectsEmpty');

    function applyFilter(cat) {
        let visible = 0;
        projectCards.forEach((card) => {
            const match = cat === 'all' || card.dataset.category === cat;
            card.classList.toggle('is-hidden', !match);
            if (match) visible++;
        });
        if (countEl) {
            countEl.textContent = String(visible).padStart(2, '0');
        }
        if (emptyEl) {
            emptyEl.hidden = visible > 0;
        }
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            applyFilter(btn.dataset.filter || 'all');
        });
    });

    // Project Detail Modal
    const projModal   = document.getElementById('projectModal');
    const closeProj   = document.getElementById('closeProjBtn');
    const bannerEl    = document.getElementById('projModalBanner');
    const metaEl      = document.getElementById('projModalMeta');
    const titleEl     = document.getElementById('projModalTitle');
    const roleEl      = document.getElementById('projModalRole');
    const toolsEl     = document.getElementById('projModalTools');
    const processEl   = document.getElementById('projModalProcess');
    const resultEl    = document.getElementById('projModalResult');

    function openProjectModal(card) {
        if (!projModal) return;
        if (bannerEl) bannerEl.style.background = card.dataset.gradient || '#141824';
        if (metaEl) metaEl.textContent = card.dataset.meta || '';
        if (titleEl) titleEl.textContent = card.dataset.title || '';
        if (roleEl) roleEl.textContent = card.dataset.role || '';
        if (toolsEl) toolsEl.textContent = card.dataset.tools || '';
        if (processEl) processEl.textContent = card.dataset.process || '';
        if (resultEl) resultEl.textContent = card.dataset.result || '';

        projModal.classList.add('open');
        projModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        if (!projModal) return;
        projModal.classList.remove('open');
        projModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    projectCards.forEach((card) => {
        card.addEventListener('click', () => openProjectModal(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(card);
            }
        });
    });

    if (closeProj) closeProj.addEventListener('click', closeProjectModal);
    if (projModal) {
        projModal.addEventListener('click', (e) => {
            if (e.target === projModal) closeProjectModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projModal && projModal.classList.contains('open')) {
            closeProjectModal();
        }
    });
})();

/* ========================
   HERO PORTRAIT SILHOUETTE LIGHT SWEEP
   (Canvas source-in compositing — exact PNG alpha mask, zero box leak)
   ======================== */
(() => {
    const heroImg = document.getElementById('heroImg');
    const lightCanvas = document.getElementById('heroLightCanvas');
    if (!heroImg || !lightCanvas || prefersReducedMotion) return;

    const lCtx = lightCanvas.getContext('2d');
    if (!lCtx) return;

    function syncSize() {
        const rect = lightCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        lightCanvas.width = Math.round(rect.width);
        lightCanvas.height = Math.round(rect.height);
    }

    const cycleMs = 6500;
    const sweepEnd = 0.55;
    let startTime = null;

    function renderSweep(now) {
        if (startTime === null) startTime = now;
        const t = ((now - startTime) % cycleMs) / cycleMs;

        const w = lightCanvas.width;
        const h = lightCanvas.height;

        if (w && h && heroImg.complete && heroImg.naturalWidth > 0) {
            lCtx.clearRect(0, 0, w, h);

            if (t <= sweepEnd) {
                const p = t / sweepEnd;
                const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
                const alpha = p < 0.15 ? p / 0.15 : p > 0.85 ? (1 - p) / 0.15 : 1;

                // Match CSS object-fit: cover; object-position: top center;
                const imgAspect = heroImg.naturalWidth / heroImg.naturalHeight;
                const boxAspect = w / h;
                let dw, dh, dx, dy;
                if (boxAspect > imgAspect) {
                    dw = w;
                    dh = w / imgAspect;
                    dx = 0;
                    dy = 0;
                } else {
                    dh = h;
                    dw = h * imgAspect;
                    dx = (w - dw) / 2;
                    dy = 0;
                }

                // 1. Stamp exact PNG silhouette alpha
                lCtx.globalCompositeOperation = 'source-over';
                lCtx.drawImage(heroImg, dx, dy, dw, dh);

                // 2. Clip sweeping studio light strictly inside the PNG silhouette
                lCtx.globalCompositeOperation = 'source-in';
                const bandWidth = w * 0.45;
                const cx = -bandWidth + (w + bandWidth * 2) * eased;
                const grad = lCtx.createLinearGradient(cx - bandWidth, 0, cx + bandWidth, h * 0.35);
                const dark = document.documentElement.getAttribute('data-theme') !== 'light';
                const peak = dark ? 0.22 * alpha : 0.28 * alpha;
                const edge = dark ? 0.06 * alpha : 0.08 * alpha;

                grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
                grad.addColorStop(0.35, `rgba(255, 255, 255, ${edge.toFixed(3)})`);
                grad.addColorStop(0.5, `rgba(255, 255, 255, ${peak.toFixed(3)})`);
                grad.addColorStop(0.65, `rgba(255, 255, 255, ${edge.toFixed(3)})`);
                grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

                lCtx.fillStyle = grad;
                lCtx.fillRect(0, 0, w, h);
                lCtx.globalCompositeOperation = 'source-over';
            }
        }

        requestAnimationFrame(renderSweep);
    }

    function start() {
        syncSize();
        window.addEventListener('resize', syncSize);
        requestAnimationFrame(renderSweep);
    }

    if (heroImg.complete && heroImg.naturalWidth > 0) {
        start();
    } else {
        heroImg.addEventListener('load', start, { once: true });
    }
})();