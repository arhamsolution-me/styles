document.addEventListener('DOMContentLoaded', () => {

    // ─── Staggered Nav Entrance ──────────────────────────────────────────────────
    document.querySelectorAll('.nav-bar').forEach((bar, i) => {
        const els = [bar.querySelector('.logo'), ...bar.querySelectorAll('.nav-links li'), bar.querySelector('.cta-button')];
        els.forEach(el => { el.style.transform = 'translateX(-15px)'; el.style.transition = 'all 0.6s cubic-bezier(0.16,1,0.3,1)'; });
        setTimeout(() => {
            els.forEach((el, j) => setTimeout(() => { el.style.transform = 'translateX(0)'; }, j * 90));
        }, 400 + i * 200);
    });

    // ─── Fighter SVGs ────────────────────────────────────────────────────────────
    // Fighter 1: faces RIGHT (white — for dark bar)
    const SVG_RIGHT = `
    <svg viewBox="0 0 55 65" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="55" height="65">
        <circle cx="18" cy="8" r="7"/>
        <line x1="18" y1="15" x2="20" y2="33" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
        <!-- back arm up -->
        <line x1="19" y1="22" x2="6"  y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <!-- attack arm forward right -->
        <line x1="19" y1="22" x2="38" y2="20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <!-- sword pointing right -->
        <line x1="38" y1="20" x2="54" y2="14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="36" y1="17" x2="40" y2="24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <!-- legs battle stance -->
        <line x1="20" y1="33" x2="8"  y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="20" y1="33" x2="32" y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;

    // Fighter 2: faces LEFT (black — for light bar) — mirrored version
    const SVG_LEFT = `
    <svg viewBox="0 0 55 65" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="55" height="65" style="transform:scaleX(-1)">
        <circle cx="18" cy="8" r="7"/>
        <line x1="18" y1="15" x2="20" y2="33" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="19" y1="22" x2="6"  y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="19" y1="22" x2="38" y2="20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="38" y1="20" x2="54" y2="14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="36" y1="17" x2="40" y2="24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <line x1="20" y1="33" x2="8"  y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="20" y1="33" x2="32" y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;

    // ─── Create Fighters as fixed-position elements ───────────────────────────
    function makeFighter(svg, color) {
        const el = document.createElement('div');
        el.className = 'fighter';
        el.style.color = color;
        el.innerHTML = svg;
        document.body.appendChild(el);
        return el;
    }

    const f1 = makeFighter(SVG_RIGHT, '#ffffff'); // white — top bar
    const f2 = makeFighter(SVG_LEFT,  '#111111'); // black — bottom bar

    // ─── Helper: move a fighter smoothly ────────────────────────────────────────
    function moveTo(el, x, y, speed = 600) {
        el.style.transition = `left ${speed}ms cubic-bezier(0.25,0.46,0.45,0.94), top ${speed}ms cubic-bezier(0.25,0.46,0.45,0.94)`;
        el.style.left = `${x}px`;
        el.style.top  = `${y}px`;
    }

    function moveToFast(el, x, y) { moveTo(el, x, y, 320); }

    const delay = ms => new Promise(r => setTimeout(r, ms));

    // ─── Spark Effect ────────────────────────────────────────────────────────────
    function spark(x, y) {
        const s = document.createElement('div');
        s.className = 'clash-spark';
        s.style.left = `${x}px`;
        s.style.top  = `${y}px`;
        s.innerHTML = `
        <svg viewBox="0 0 80 80" width="80" height="80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="white" stroke-width="2.5" stroke-linecap="round">
                <line x1="40" y1="5"  x2="40" y2="20"/>
                <line x1="40" y1="60" x2="40" y2="75"/>
                <line x1="5"  y1="40" x2="20" y2="40"/>
                <line x1="60" y1="40" x2="75" y2="40"/>
                <line x1="14" y1="14" x2="24" y2="24"/>
                <line x1="56" y1="56" x2="66" y2="66"/>
                <line x1="66" y1="14" x2="56" y2="24"/>
                <line x1="24" y1="56" x2="14" y2="66"/>
                <line x1="28" y1="10" x2="32" y2="20"/>
                <line x1="10" y1="28" x2="20" y2="32"/>
                <line x1="52" y1="10" x2="48" y2="20"/>
                <line x1="70" y1="28" x2="60" y2="32"/>
            </g>
            <circle cx="40" cy="40" r="6" fill="white" opacity="0.95"/>
        </svg>`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 550);
    }

    // ─── Main Fight Loop ─────────────────────────────────────────────────────────
    async function fightLoop() {
        const darkBar  = document.getElementById('nav-dark');
        const lightBar = document.getElementById('nav-light');

        while (true) {
            const dr = darkBar.getBoundingClientRect();
            const lr = lightBar.getBoundingClientRect();
            const vw = window.innerWidth;
            const vh = window.innerHeight;

            // Home positions — sitting on their bars
            const home1 = { x: dr.right - 70,  y: dr.top - 60  }; // right of dark bar
            const home2 = { x: lr.left + 10,   y: lr.top - 60  }; // left of light bar

            // ── Phase 1: Go Home (idle) ──────────────────────────────────────
            // Clean up all combat classes
            f1.className = 'fighter fighter-idle fighter-move';
            f2.className = 'fighter fighter-idle fighter-move';
            
            moveTo(f1, home1.x, home1.y, 600);
            moveTo(f2, home2.x, home2.y, 600);

            await delay(1800 + Math.random() * 2000);

            // ── Phase 2: Pick clash zone (10 Points) ──────────────────────────
            const pts = [
                {x: vw * 0.5,  y: Math.max(30, dr.top - 120)},              // 1. Top Center
                {x: vw * 0.5,  y: (dr.bottom+lr.top)/2 - 30}, // 2. Mid Center
                {x: vw * 0.5,  y: lr.bottom + 60},            // 3. Bottom Center
                {x: vw * 0.25, y: Math.max(30, dr.top - 100)},              // 4. Top Left
                {x: vw * 0.75, y: Math.max(30, dr.top - 100)},              // 5. Top Right
                {x: vw * 0.15, y: (dr.bottom+lr.top)/2 - 30}, // 6. Mid Left
                {x: vw * 0.85, y: (dr.bottom+lr.top)/2 - 30}, // 7. Mid Right
                {x: vw * 0.25, y: lr.bottom + 80},            // 8. Bottom Left
                {x: vw * 0.75, y: lr.bottom + 80},            // 9. Bottom Right
                {x: vw * 0.65, y: (dr.bottom+lr.top)/2 + 20}  // 10. Mid Center-Offset
            ];

            const p = pts[Math.floor(Math.random() * pts.length)];
            
            // Keep them slightly separated horizontally at the clash point
            const clash1 = { x: p.x - 45, y: p.y };
            const clash2 = { x: p.x + 0,  y: p.y };

            // ── Phase 3: Charge! ─────────────────────────────────────────────
            f1.className = 'fighter fighter-charge';
            f2.className = 'fighter fighter-charge';
            
            moveTo(f1, clash1.x, clash1.y, 350);
            moveTo(f2, clash2.x, clash2.y, 350);

            await delay(360);

            // ── Phase 4: CLASH ───────────────────────────────────────────────
            f1.classList.add('fighter-clash');
            f2.classList.add('fighter-clash');
            spark(p.x + 5, p.y + 15);

            await delay(150);

            // ── Phase 5: Rebound & Backflip ──────────────────────────────────
            f1.className = 'fighter fighter-rebound fighter-backflip-l';
            f2.className = 'fighter fighter-rebound fighter-backflip-r';
            
            moveTo(f1, clash1.x - 80, clash1.y - 20, 500);
            moveTo(f2, clash2.x + 80, clash2.y - 20, 500);

            await delay(550); // Wait for the backflip to finish
        }
    }

    // Start after navs are visible
    setTimeout(fightLoop, 1200);

    // ─── Copy Email ──────────────────────────────────────────────────────────────
    document.querySelectorAll('.cta-button').forEach(btn => {
        btn.addEventListener('click', () => {
            const span = btn.querySelector('.email');
            const orig = span.innerText;
            navigator.clipboard.writeText(orig).then(() => {
                span.innerText = 'Copied!';
                btn.classList.add('copied');
                setTimeout(() => { span.innerText = orig; btn.classList.remove('copied'); }, 2000);
            });
        });
    });

    // ─── Click Drop Attacker ──────────────────────────────────────────────────
    const COMBOS = [
        { name: 'combo-easy',   dur: '0.9s' },
        { name: 'combo-medium', dur: '0.8s' },
        { name: 'combo-hard',   dur: '0.65s' },
        { name: 'combo-ultra',  dur: '0.5s' }
    ];

    function dropAttacker(e) {
        // Prevent dropping ONLY if clicking the email copy button
        if(e.target.closest('.cta-button')) return;

        const x = e.clientX;
        const y = e.clientY;
        
        const isDarkBar = e.target.closest('#nav-dark');
        const isLightBar = e.target.closest('#nav-light');
        let color = '#ffffff';

        if (isLightBar) {
            color = '#111111';
        } else if (isDarkBar) {
            color = '#ffffff';
        } else {
            const darkBar = document.getElementById('nav-dark');
            const lightBar = document.getElementById('nav-light');
            let splitY = window.innerHeight / 2;
            if (darkBar && lightBar) {
                splitY = (darkBar.getBoundingClientRect().bottom + lightBar.getBoundingClientRect().top) / 2;
            }
            color = y < splitY ? '#ffffff' : '#111111';
        }

        const attacker = document.createElement('div');
        attacker.className = 'drop-attacker';
        attacker.style.left = `${x - 20}px`;
        attacker.style.top = `-100px`;
        attacker.style.color = color;

        // Base attacker SVG (facing right usually)
        attacker.innerHTML = `
        <svg viewBox="0 0 55 65" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="55" height="65">
            <circle cx="18" cy="8" r="7"/>
            <line x1="18" y1="15" x2="20" y2="33" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
            <g class="arm-back">
                <line x1="19" y1="22" x2="6" y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </g>
            <g class="arm-front">
                <line x1="19" y1="22" x2="38" y2="20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                <line x1="38" y1="20" x2="54" y2="14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="36" y1="17" x2="40" y2="24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </g>
            <line x1="20" y1="33" x2="8" y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="20" y1="33" x2="32" y2="56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`;

        document.body.appendChild(attacker);

        // Randomly pick a combo tier
        const combo = COMBOS[Math.floor(Math.random() * COMBOS.length)];

        // Drop down to click position
        setTimeout(() => {
            attacker.style.transition = 'top 0.4s cubic-bezier(0.55, 0.085, 0.68, 0.53)';
            attacker.style.top = `${y - 45}px`;
        }, 10);

        // When landed, start attack
        setTimeout(() => {
            attacker.classList.add('do-attack', combo.name);
            attacker.style.setProperty('--atk-dur', combo.dur);
            
            // Visual impact spark
            spark(x + 15, y);

        }, 410);

        // Remove after done
        setTimeout(() => attacker.remove(), 1600);
    }

    document.addEventListener('click', dropAttacker);
});
