// Independent enhancements: each feature can run on any of the three pages.
(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const themeButton = document.querySelector('#theme-toggle');
    function syncTheme() {
        const light = root.classList.contains('light-mode');
        themeButton.textContent = light ? '☾' : '☀';
        themeButton.setAttribute('aria-pressed', String(light));
        themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    }
    if (themeButton) {
        syncTheme();
        themeButton.addEventListener('click', () => {
            root.classList.toggle('light-mode');
            try { localStorage.setItem('aliPortfolioTheme', root.classList.contains('light-mode') ? 'light' : 'dark'); } catch (_) {}
            syncTheme();
        });
    }

    const typing = document.querySelector('#typing-text');
    if (typing && !reducedMotion) {
        const phrases = ['Information Technologies Student', 'AI Enthusiast', 'Prompt Engineering Learner', 'Gamer'];
        let word = 0, count = phrases[0].length, deleting = true;
        function tick() {
            count += deleting ? -1 : 1;
            typing.textContent = phrases[word].slice(0, count);
            let delay = deleting ? 40 : 75;
            if (count === 0) { deleting = false; word = (word + 1) % phrases.length; delay = 250; }
            else if (count === phrases[word].length && !deleting) { deleting = true; delay = 1500; }
            setTimeout(tick, delay);
        }
        setTimeout(tick, 1500);
    }

    const topButton = document.querySelector('#back-to-top');
    if (topButton) {
        const sync = () => { topButton.hidden = scrollY < 250; };
        addEventListener('scroll', sync, { passive: true }); sync();
        topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' }));
    }

    if (!reducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        }), { threshold: 0.05 });
        document.querySelectorAll('.highlight-card, .content-card, .achievement-card, .project-card, .logic-simulator-section, .quest-section').forEach(el => {
            if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal-ready'); observer.observe(el); }
        });
    }

    const dialog = document.querySelector('#image-modal');
    if (dialog) {
        const image = document.querySelector('#modal-image');
        document.querySelectorAll('.photo-button').forEach(button => button.addEventListener('click', () => {
            const source = button.querySelector('img'); image.src = source.src; image.alt = source.alt; dialog.showModal();
        }));
        document.querySelector('#close-modal').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    }

    const gate = document.querySelector('#gate-select');
    if (gate) {
        const a = document.querySelector('#input-a'), b = document.querySelector('#input-b');
        function update() {
            const x = Number(a.textContent), y = Number(b.textContent);
            const result = gate.value === 'NOT' ? 1-x : gate.value === 'AND' ? x*y : Number(Boolean(x || y));
            document.querySelector('#input-b-group').hidden = gate.value === 'NOT';
            document.querySelector('#logic-output').textContent = result;
            document.querySelector('#logic-led').classList.toggle('on', result === 1);
            document.querySelector('#logic-explanation').textContent = gate.value === 'NOT' ? `NOT ${x} = ${result}. The input is reversed.` : `${x} ${gate.value} ${y} = ${result}. ${gate.value === 'AND' ? 'Both inputs must be 1.' : 'At least one input must be 1.'}`;
        }
        [a,b].forEach(button => button.addEventListener('click', () => { const on = button.textContent === '0'; button.textContent = on ? '1' : '0'; button.setAttribute('aria-pressed', String(on)); update(); }));
        gate.addEventListener('change', update); update();
    }

    const canvas = document.querySelector('#particle-canvas');
    const ctx = canvas?.getContext('2d');
    if (ctx && !reducedMotion) {
        let particles = [], width, height;
        function resize() {
            width = innerWidth; height = innerHeight;
            const ratio = Math.min(devicePixelRatio || 1, 2);
            canvas.width = width * ratio; canvas.height = height * ratio; ctx.setTransform(ratio,0,0,ratio,0,0);
            particles = Array.from({length: width < 768 ? 28 : 55}, () => ({x: Math.random()*width,y:Math.random()*height,dx:(Math.random()-.5)*.5,dy:(Math.random()-.5)*.5,r:Math.random()*1.6+1}));
        }
        function draw() {
            ctx.clearRect(0,0,width,height);
            const light = root.classList.contains('light-mode');
            ctx.fillStyle = light ? '#7c3aed35' : '#a78bfa65';
            ctx.strokeStyle = light ? '#7c3aed12' : '#a78bfa20';
            particles.forEach((p,i) => {
                p.x += p.dx; p.y += p.dy;
                if(p.x < 0 || p.x > width) p.dx *= -1;
                if(p.y < 0 || p.y > height) p.dy *= -1;
                ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
                for(let j=i+1;j<particles.length;j++) { const q=particles[j]; if(Math.hypot(p.x-q.x,p.y-q.y)<110) {ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();} }
            });
            requestAnimationFrame(draw);
        }
        resize(); addEventListener('resize',resize); draw();
    }
})();
