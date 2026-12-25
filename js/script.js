const screen = document.querySelector('#screen');
const audioToggle = document.querySelector('#audio-toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DRAW_DURATION = 3000;
let remaining = [];
let current = null;
let direct = false;
let timer = null;
let soundEnabled = false;
let phase = 'natal';
let audioVersion = 0;

// Trilhas e efeitos sonoros.
const tracks = {
    natal: new Audio('assets/audio/natal.mp3'),
    suspense: new Audio('assets/audio/suspense.mp3'),
    revelacao: new Audio('assets/audio/revelacao.mp3')
};
tracks.natal.loop = true;
tracks.natal.volume = 0.35;
tracks.suspense.loop = true;
tracks.suspense.volume = 0.65;
tracks.revelacao.volume = 0.75;

function playTrack(track) {
    return track.play().catch(error => {
        console.warn('Não foi possível reproduzir o áudio:', error);
    });
}

function syncAudio() {
    const version = ++audioVersion;
    Object.entries(tracks).forEach(([name, track]) => {
        if (!soundEnabled || name !== phase) {
            track.pause();
            if (name !== 'natal') track.currentTime = 0;
        }
    });
    if (!soundEnabled) return;
    const track = tracks[phase];
    if (phase === 'revelacao') {
        track.onended = () => {
            if (version === audioVersion) setPhase('natal');
        };
        track.play().catch(error => {
            console.warn('Efeito indisponível:', error);
            if (version === audioVersion) setPhase('natal');
        });
    } else {
        playTrack(track);
    }
}

function setPhase(next) {
    if (phase === next) return;
    phase = next;
    syncAudio();
}

function setSound(enabled) {
    soundEnabled = enabled;
    audioToggle.textContent = enabled ? '🔊 Silenciar som' : '🔇 Ativar som';
    audioToggle.setAttribute('aria-pressed', String(enabled));
    syncAudio();
}

audioToggle.addEventListener('click', () => setSound(!soundEnabled));
tracks.revelacao.addEventListener('error', () => {
    if (phase === 'revelacao') setPhase('natal');
});

const jokes = [
    'Diretamente do túnel do tempo...',
    'O arquivo histórico foi desbloqueado!',
    'O passado sempre volta no Natal.',
    'Uma relíquia do acervo da família!',
    'Antes da atualização de software...',
    'O Papai Noel encontrou esta no backup.',
    'Versão clássica, edição limitada.',
    'Registro histórico recuperado com sucesso.'
];

const tree = `<svg class="tree" viewBox="0 0 180 200" aria-hidden="true">
    <path fill="#a87846" d="M82 153h16v25H82z"/>
    <path fill="#387b50" d="M90 20 45 84h20l-40 48h25l-32 30h144l-32-30h25l-40-48h20z"/>
    <path fill="#e9cb89" d="m90 2 5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z"/>
    <path d="M58 80q40 32 72 22M40 126q55 35 105 12" stroke="#e9cb89" stroke-width="3" fill="none"/>${[[75,65],[105,82],[55,116],[110,135],[80,143]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i%2?'#e9cb89':'#d95058'}"/>`).join('')}<rect x="22" y="166" width="39" height="27" rx="3" fill="#a72f40"/>
    <rect x="119" y="170" width="37" height="23" rx="3" fill="#a72f40"/>
    <path d="M41 166v27M22 177h39M137 170v23M119 180h37" stroke="#e9cb89" stroke-width="4"/>
    </svg>`;

// Navegação e renderização das telas.
function render(html) {
    clearInterval(timer);
    screen.innerHTML = `<div class="reveal">${html}</div>`;
}

function btn(text, fn, secondary = false) {
    const b = document.createElement('button');
    b.textContent = text;
    if (secondary) b.className = 'secondary';
    b.onclick = fn;
    screen.firstElementChild.append(b);
    return b;
}

function progress() {
    const total = amigos.length;
    const completed = total - remaining.length;
    return direct ? '' : `
        <div class="progress"><span style="width:${completed / total * 100}%"></span></div>
        <div class="small">${completed} de ${total} homenagens</div>`;
}

function home() {
    setPhase('natal');
    remaining = [...amigos];
    direct = false;
    current = null;
    render(`${tree}<h1>La Grande Família</h1>
        <p>O Papai Noel passou por aqui e deixou uma surpresa especial para cada um de vocês. Preparados para uma viagem no tempo?</p>`);
    btn('🔊 Começar com som', () => {
        setSound(true);
        drawScreen();
    });
    btn('Começar sem som', () => {
        setSound(false);
        drawScreen();
    }, true);
    btn('Ir direto à minha homenagem', choose, true);
}

function choose() {
    setPhase('natal');
    render(`<h2>Quem é você?</h2>
        <p>Escolha seu nome para abrir seu presente.</p>
        <div class="choices">
        </div>`);
    for (const a of amigos) {
        const b = document.createElement('button');
        b.className = 'secondary';
        b.textContent = a.nome;
        b.onclick = () => {
            direct = true;
            current = a;
            oldPhoto();
        };
        screen.querySelector('.choices').append(b);
    }
    btn('Voltar', home, true);
}

function drawScreen() {
    setPhase('natal');
    if (!remaining.length) return finale();
    render(`<div class="eyebrow">SORTEIO DE NATAL</div>
        <h2 id="roulette">Quem será ${remaining.length === amigos.length?'o primeiro':'o próximo'}?</h2>
        <p>Que a sorte esteja com vocês!</p>${progress()}`);
    const b = btn('🎲 Sortear pessoa', () => {
        b.disabled = true;
        skip.disabled = true;
        const chosen = remaining[Math.floor(Math.random() * remaining.length)];
        const finish = () => {
            clearInterval(timer);
            current = chosen;
            remaining = remaining.filter(a => a !== chosen);
            setPhase(soundEnabled ? 'revelacao' : 'natal');
            oldPhoto();
        };
        if (reduced) return finish();
        setPhase('suspense');
        const start = performance.now();
        let ticks = 0;
        timer = setInterval(() => {
            if (performance.now() - start >= DRAW_DURATION) return finish();
            screen.querySelector('#roulette').textContent = remaining[ticks++ % remaining.length].nome;
        }, 95);
    });
    const skip = btn('Ir direto à minha homenagem', choose, true);
}

function oldPhoto() {
    render(`<div class="eyebrow">DO FUNDO DO BAÚ</div>
        <h2>E o presente vai para... ${current.nome}!</h2>
        <img class="portrait" src="assets/${current.antiga}" alt="Foto antiga de ${current.nome}">
        <p>${jokes[amigos.indexOf(current)]} 😂</p>${progress()}`);
    btn('Agora falando sério... ❤️', newPhoto);
}

function newPhoto() {
    render(`<div class="eyebrow">UM PRESENTE ESPECIAL</div>
        <h2>Feliz Natal, ${current.nome}! ❤️</h2>
        <img class="portrait" src="assets/${current.atual}" alt="Foto atual de ${current.nome}">
        <p>Que seu Natal seja cheio de amor, paz, alegria e momentos especiais. Que venham muitas conquistas e mais histórias para vivermos juntos!</p>${progress()}`);
    confetti();
    const last = direct || !remaining.length;
    btn(last ? '🎄 Ver a surpresa final' : 'Quem será o próximo?', last ? finale : drawScreen);
}

function finale() {
    setPhase('natal');
    render(`<div class="eyebrow">NOSSA FAMÍLIA ESCOLHIDA</div>
        <h2>Feliz Natal, La Grande Família!</h2>
        <img class="group" src="assets/felizNatal.webp" alt="Árvore de Natal com as fotos dos nove integrantes">
        <p>O tempo passou, a gente cresceu e muita coisa mudou. Mas que sorte a nossa ainda termos uns aos outros! Que nunca nos faltem motivos para rir juntos, histórias para contar e momentos para guardar. Amo vocês! ❤️</p>
        <p class="small">Com carinho, da amiga programadora de vocês, Ju.<br>Desenvolvido com HTML, CSS, JavaScript e uma quantidade questionável de amor.</p>`);
    confetti();
    btn('Assistir novamente', home, true);
}

// Efeitos visuais.
function confetti() {
    if (reduced) return;
    for (let i = 0; i < 55; i++) {
        const e = document.createElement('i');
        e.className = 'confetti';
        e.style.left = Math.random() * 100 + 'vw';
        e.style.background = ['#e9cb89', '#c83d50', '#75bc8c', '#fff'][i % 4];
        e.style.setProperty('--drift', Math.random() * 160 - 80 + 'px');
        e.style.animationDelay = Math.random() * .5 + 's';
        document.body.append(e);
        setTimeout(() => e.remove(), 2600);
    }
}

if (!reduced) {
    for (let i = 0; i < 40; i++) {
        const e = document.createElement('span');
        e.className = 'flake';
        e.textContent = '❄';
        e.style.left = Math.random() * 100 + 'vw';
        e.style.fontSize = 6 + Math.random() * 12 + 'px';
        e.style.animationDuration = 6 + Math.random() * 10 + 's';
        e.style.animationDelay = -Math.random() * 15 + 's';
        document.querySelector('#snow').append(e);
    }
}

home();
