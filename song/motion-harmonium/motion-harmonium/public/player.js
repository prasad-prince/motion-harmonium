const socket = io();

const connectionStatus = document.getElementById('connection-status');
const statusDot = document.getElementById('status-dot');
const activeNoteDisplay = document.getElementById('active-note');
const vizBar = document.getElementById('viz-bar');

const keys = {
    sa: document.getElementById('key-sa'),
    re: document.getElementById('key-re'),
    ga: document.getElementById('key-ga'),
    ma: document.getElementById('key-ma'),
};

const sounds = {
    sa: document.getElementById('saSound'),
    re: document.getElementById('reSound'),
    ga: document.getElementById('gaSound'),
    ma: document.getElementById('maSound'),
};

// A–Z chromatic scale frequencies
const letterFreq = {
    a:261.63, b:277.18, c:293.66, d:311.13, e:329.63, f:349.23,
    g:369.99, h:392.00, i:415.30, j:440.00, k:466.16, l:493.88,
    m:523.25, n:554.37, o:587.33, p:622.25, q:659.25, r:698.46,
    s:739.99, t:783.99, u:830.61, v:880.00, w:932.33, x:987.77,
    y:1046.50, z:1108.73
};

let audioCtx = null;
let audioUnlocked = false;

function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    getCtx();
    Object.values(sounds).forEach(s => {
        if (!s) return;
        s.volume = 0;
        s.play().then(() => { s.pause(); s.currentTime = 0; s.volume = 1; }).catch(()=>{});
    });
}

document.addEventListener('click', unlockAudio);
document.addEventListener('touchstart', unlockAudio);

// Socket events
socket.on('connect', () => {
    connectionStatus.textContent = 'Connected';
    statusDot.classList.add('connected');
});
socket.on('disconnect', () => {
    connectionStatus.textContent = 'Disconnected';
    statusDot.classList.remove('connected');
});
socket.on('play_note', (note) => {
    getCtx();
    playNote(note);
});

function playNote(note) {
    if (!note) return;

    // Show note name
    activeNoteDisplay.textContent = note.toUpperCase();

    // Animate viz bar
    if (vizBar) {
        vizBar.classList.remove('active');
        void vizBar.offsetWidth; // reflow trick to restart animation
        vizBar.innerHTML = '<div class="viz-fill"></div>';
        vizBar.classList.add('active');
    }

    setTimeout(() => {
        if (activeNoteDisplay.textContent === note.toUpperCase()) {
            activeNoteDisplay.textContent = '—';
        }
        if (vizBar) vizBar.classList.remove('active');
    }, 700);

    // If it's one of the 4 MP3 notes
    if (sounds[note]) {
        highlightKey(note);
        const s = sounds[note];
        s.currentTime = 0; s.volume = 1;
        s.play().catch(() => playSynth(letterFreq[note] || 440, note));
        return;
    }

    // A–Z synth tone
    if (letterFreq[note]) {
        playSynth(letterFreq[note], note);
    }
}

function playSynth(freq, note) {
    const ctx = getCtx();

    // Harmonium-like sound: two oscillators slightly detuned
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 1.003; // slight detune = richer sound

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.03);
    gain.gain.setValueAtTime(0.25, ctx.currentTime + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(); osc2.start();
    osc1.stop(ctx.currentTime + 1.2);
    osc2.stop(ctx.currentTime + 1.2);
}

function highlightKey(note) {
    Object.values(keys).forEach(k => { if(k) k.classList.remove('active'); });
    if (keys[note]) {
        keys[note].classList.add('active');
        setTimeout(() => keys[note].classList.remove('active'), 350);
    }
}

// Manual key click
Object.entries(keys).forEach(([noteName, keyEl]) => {
    if (!keyEl) return;
    keyEl.addEventListener('mousedown', () => { unlockAudio(); playNote(noteName); });
    keyEl.addEventListener('touchstart', (e) => { e.preventDefault(); unlockAudio(); playNote(noteName); });
});