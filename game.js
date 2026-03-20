/* ============================================================
   ぽこぽこクラッシュ - Game Engine
   ============================================================ */

// ============================================================
// Audio Manager (Web Audio API)
// ============================================================
class AudioManager {
    constructor() {
        this.ctx = null;
        this.initialized = false;
        this.masterVolume = 0.5;
        this.soundMode = 'normal';
    }
    init() {
        if (this.initialized) return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    }

    playNoise(duration, volume = 0.2, delay = 0) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime + delay;
        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(volume * this.masterVolume, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 2000;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(t);
        noise.stop(t + duration);
    }

    // はじけるような「ポコン」という音（もっとポコポコに！）
    playPop(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        
        // ピッチの急降下で水滴や泡のような「ポコッ」感を強調
        osc.frequency.setValueAtTime(freq * 2.0, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.8, t + 0.04);
        
        // 音の減衰も早めにして歯切れの良いポコポコ音に
        gain.gain.setValueAtTime(volume * this.masterVolume, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.15));
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // ぷにぷに音
    playPuni(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        
        // ピッチの急上昇で「ぷにっ」感を出す
        osc.frequency.setValueAtTime(freq * 0.5, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + duration * 0.3);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.2, t + duration);
        
        // アタックを少し柔らかく
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(volume * this.masterVolume, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.25));
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // とんとん音（木を叩くような鈍い音）
    playTonton(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle'; // 少し丸みと鈍さ
        osc.frequency.setValueAtTime(freq * 0.7, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + duration);
        gain.gain.setValueAtTime(volume * this.masterVolume * 0.8, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.2));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // ぱんぱん音（破裂音や手を叩く音）
    playPanpan(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq * 1.2, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + duration * 0.5);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(volume * this.masterVolume * 0.6, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.2));
        
        // 少しノイズも混ぜてアタック感を出す
        this.playNoise(duration * 0.3, volume * 0.4, 0);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // こんこん音（硬い木や竹を叩く音。とんとんより少し高く短め）
    playKonkon(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine'; // カーブで硬さを出す
        osc.frequency.setValueAtTime(freq * 1.5, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.8, t + 0.05);
        gain.gain.setValueAtTime(volume * this.masterVolume * 0.9, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.1));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // ぺんぺん音（定規で弾いたような音）
    playPenpen(freq, duration, volume = 0.3) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 1.8, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.9, t + 0.05);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(volume * this.masterVolume * 0.5, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(duration, 0.15));
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1200;
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + duration);
    }

    // 1回目ヒット：軽い「ポチッ」
    playHit1() {
        if (this.soundMode === 'puni') {
            this.playPuni(400, 0.15, 0.2);
        } else if (this.soundMode === 'tonton') {
            this.playTonton(300, 0.1, 0.3);
        } else if (this.soundMode === 'panpan') {
            this.playPanpan(500, 0.1, 0.2);
        } else if (this.soundMode === 'konkon') {
            this.playKonkon(600, 0.08, 0.25);
        } else if (this.soundMode === 'penpen') {
            this.playPenpen(500, 0.1, 0.2);
        } else {
            this.playPop(600, 0.1, 0.2);
        }
    }

    // 2回目ヒット：少し低い「ポコッ」
    playHit2() {
        if (this.soundMode === 'puni') {
            this.playPuni(300, 0.18, 0.25);
        } else if (this.soundMode === 'tonton') {
            this.playTonton(200, 0.12, 0.35);
        } else if (this.soundMode === 'panpan') {
            this.playPanpan(400, 0.12, 0.25);
        } else if (this.soundMode === 'konkon') {
            this.playKonkon(450, 0.1, 0.3);
        } else if (this.soundMode === 'penpen') {
            this.playPenpen(380, 0.12, 0.25);
        } else {
            this.playPop(450, 0.12, 0.25);
        }
    }

    // 破壊音：はじける「パコォン！」
    playBreak() {
        if (this.soundMode === 'puni') {
            this.playPuni(200, 0.25, 0.4);
            // 高音の少しキラキラしたぷに音を添える
            this.playPuni(800, 0.15, 0.15);
        } else if (this.soundMode === 'tonton') {
            this.playTonton(150, 0.2, 0.5);
            this.playTonton(400, 0.1, 0.2);
        } else if (this.soundMode === 'panpan') {
            this.playPanpan(250, 0.2, 0.4);
            this.playPanpan(700, 0.1, 0.15);
        } else if (this.soundMode === 'konkon') {
            this.playKonkon(250, 0.15, 0.5);
            this.playKonkon(800, 0.08, 0.2);
        } else if (this.soundMode === 'penpen') {
            this.playPenpen(200, 0.2, 0.4);
            this.playPenpen(900, 0.1, 0.2);
        } else {
            this.playPop(300, 0.2, 0.4);
            // 高音のキラキラ音を添える
            this.playPop(1200, 0.05, 0.1);
        }
    }

    // 爆発ブロック破壊音：重厚な「ドピュゥン！」
    playExplosion() {
        this.playPop(150, 0.4, 0.5);
        this.playNoise(0.2, 0.2);
        for(let i=0; i<3; i++) {
            this.playPop(400 + i*200, 0.15, 0.2, i * 0.05);
        }
    }

    // ボーナスブロック破壊音：魔法のような「ピロリィン！」
    playBonus() {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C E G C
        notes.forEach((freq, i) => {
            const t = this.ctx.currentTime + i * 0.05;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.className = 'bonus';
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.2 * this.masterVolume, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.3);
        });
    }

    // コンボ音：ドレミの音階で気持ちよく
    playCombo(comboCount) {
        const scale = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
        const note = scale[comboCount % scale.length];
        const octave = Math.floor(comboCount / scale.length);
        const freq = note * Math.pow(2, octave);
        if (this.soundMode === 'puni') {
            this.playPuni(Math.min(freq, 2000), 0.2, 0.25);
        } else if (this.soundMode === 'tonton') {
            this.playTonton(Math.min(freq * 0.8, 1500), 0.15, 0.3);
        } else if (this.soundMode === 'panpan') {
            this.playPanpan(Math.min(freq, 2000), 0.15, 0.25);
        } else if (this.soundMode === 'konkon') {
            this.playKonkon(Math.min(freq * 1.2, 2500), 0.12, 0.25);
        } else if (this.soundMode === 'penpen') {
            this.playPenpen(Math.min(freq, 2000), 0.15, 0.2);
        } else {
            this.playPop(Math.min(freq, 2000), 0.15, 0.25);
        }
    }

    // フィーバー突入：アガるサウンド
    playFeverStart() {
        for (let i = 0; i < 8; i++) {
            this.playPop(300 + i * 150, 0.2, 0.2, i * 0.05);
        }
    }

    // フィーバー終了
    playFeverEnd() {
        this.playPop(200, 0.5, 0.3);
    }
}

// ============================================================
// Particle System
// ============================================================
class Particle {
    constructor(x, y, color, size, vx, vy, life, gravity = 300) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = size;
        this.vx = vx;
        this.vy = vy;
        this.life = life;
        this.maxLife = life;
        this.gravity = gravity;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 15;
        this.type = Math.random() < 0.2 ? 'star' : Math.random() < 0.3 ? 'circle' : 'square';
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vy += this.gravity * dt;
        this.life -= dt;
        this.rotation += this.rotSpeed * dt;
    }

    draw(ctx) {
        const alpha = Math.max(0, this.life / this.maxLife);
        const scale = 0.5 + alpha * 0.5;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;

        const s = this.size * scale;
        if (this.type === 'star') {
            this.drawStar(ctx, 0, 0, 5, s, s/2);
        } else if (this.type === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, s/2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(-s/2, -s/2, s, s);
        }
        ctx.restore();
    }

    drawStar(ctx, x, y, spikes, outer, inner) {
        let rot = Math.PI / 2 * 3;
        let step = Math.PI / spikes;
        ctx.beginPath();
        ctx.moveTo(x, y - outer);
        for (let i = 0; i < spikes; i++) {
            ctx.lineTo(x + Math.cos(rot) * outer, y + Math.sin(rot) * outer);
            rot += step;
            ctx.lineTo(x + Math.cos(rot) * inner, y + Math.sin(rot) * inner);
            rot += step;
        }
        ctx.lineTo(x, y - outer);
        ctx.closePath();
        ctx.fill();
    }

    get isDead() {
        return this.life <= 0;
    }
}

// ============================================================
// Block Class
// ============================================================
const BLOCK_TYPE = {
    NORMAL: 'normal',
    EXPLOSIVE: 'explosive',
    BONUS: 'bonus',
    ICE: 'ice'
};

const GAME_MODE = {
    NORMAL: 'normal',
    DOMINO: 'domino',
    CRASH: 'crash',
    SWIPE: 'swipe'
};

const BLOCK_COLORS = {
    normal: [
        ['#ff6b8a', '#ff3e6c'],  // ピンク
        ['#42d4ff', '#1aa3ff'],  // シアン
        ['#ffd84d', '#ffb800'],  // イエロー
        ['#a78bfa', '#7c3aed'],  // パープル
        ['#34d399', '#059669'],  // グリーン
        ['#fb923c', '#ea580c'],  // オレンジ
    ],
    explosive: ['#ff4444', '#cc0000'],
    bonus: ['#ffd700', '#ffaa00'],
    ice: ['#b0e0ff', '#6cc0ff']
};

class Block {
    constructor(gridX, gridY, type = BLOCK_TYPE.NORMAL) {
        this.gridX = gridX;
        this.gridY = gridY;
        this.type = type;
        // ノーマルモード以外は基本的に1回で壊れる
        this.maxHp = 1; 
        
        this.hp = this.maxHp;
        this.alive = true;
        this.destroying = false;
        this.destroyTimer = 0;

        // Visual
        if (type === BLOCK_TYPE.NORMAL) {
            const colorIdx = Math.floor(Math.random() * BLOCK_COLORS.normal.length);
            this.colors = BLOCK_COLORS.normal[colorIdx];
        } else {
            this.colors = BLOCK_COLORS[type];
        }

        // Animation
        this.scale = 0;
        this.targetScale = 1;
        this.squashX = 1;
        this.squashY = 1;
        this.shakeX = 0;
        this.shakeY = 0;
        this.hitFlash = 0;
        this.crackLevel = 0;
        this.wobble = 0;

        // Spawn animation delay
        this.spawnDelay = (gridX + gridY) * 0.05 + Math.random() * 0.1;
        this.spawned = false;
    }

    get x() { return 0; } // Computed in draw
    get y() { return 0; }

    update(dt) {
        // Spawn animation
        if (!this.spawned) {
            this.spawnDelay -= dt;
            if (this.spawnDelay <= 0) {
                this.spawned = true;
                // はじけるような出現
                this.squashX = 0.5;
                this.squashY = 1.5;
            }
            return;
        }

        // Scale interpolation
        this.scale += (this.targetScale - this.scale) * Math.min(1, dt * 15);

        // Squash & Stretch recovery
        this.squashX += (1 - this.squashX) * Math.min(1, dt * 12);
        this.squashY += (1 - this.squashY) * Math.min(1, dt * 12);

        // Shake decay
        this.shakeX *= 0.8;
        this.shakeY *= 0.8;

        // Flash decay
        if (this.hitFlash > 0) this.hitFlash -= dt * 6;

        // Wobble decay
        if (this.wobble > 0) this.wobble -= dt * 5;

        // Crack level based on HP
        if (this.hp <= 0) {
            this.crackLevel = 3;
        } else {
            this.crackLevel = this.maxHp - this.hp;
        }

        // Destroy animation
        if (this.destroying) {
            this.destroyTimer += dt;
            this.scale = Math.max(0, 1 - this.destroyTimer * 8);
            this.squashX = 1.4;
            this.squashY = 0.6;
            if (this.destroyTimer > 0.15) {
                this.alive = false;
            }
        }
    }

    hit(damage = 1) {
        if (!this.alive || this.destroying) return 0;
        
        const actualDamage = Math.min(damage, this.hp);
        const overkill = Math.max(0, damage - this.hp);
        this.hp -= actualDamage;

        // ぷるぷるアニメーション
        this.squashX = 1.3;
        this.squashY = 0.7;
        this.shakeX = (Math.random() - 0.5) * 12;
        this.shakeY = (Math.random() - 0.5) * 12;
        this.hitFlash = 1;
        this.wobble = 1.5;

        if (this.hp <= 0) {
            this.destroying = true;
        }

        return overkill;
    }

    draw(ctx, x, y, size, isFever) {
        if (!this.alive) return;
        if (!this.spawned) return;

        const s = size * this.scale;
        if (s < 1) return;

        const cx = x + this.shakeX;
        const cy = y + this.shakeY;
        const w = s * this.squashX;
        const h = s * this.squashY;
        const radius = s * 0.25;

        ctx.save();
        ctx.translate(cx, cy);

        // Wobble effect
        if (this.wobble > 0) {
            const wobbleAngle = Math.sin(Date.now() * 0.04) * this.wobble * 0.15;
            ctx.rotate(wobbleAngle);
        }

        // Block body
        const gradient = ctx.createLinearGradient(-w/2, -h/2, w/2, h/2);
        let color0 = this.colors[0];
        let color1 = this.colors[1];

        // Fever mode: blocks glow
        if (isFever) {
            color0 = this.lerpColor(color0, '#ffffff', 0.3);
        }

        gradient.addColorStop(0, color0);
        gradient.addColorStop(1, color1);

        // Draw rounded rect (Mochimochi shape)
        const currentRadius = Math.min(w, h) * 0.45; // さらに丸く
        this.drawRoundedRect(ctx, -w/2, -h/2, w, h, currentRadius);
        ctx.fillStyle = gradient;
        ctx.fill();

        // ぷるぷるハイライト（もちもち感）
        const highlightGrad = ctx.createLinearGradient(0, -h/2, 0, 0);
        highlightGrad.addColorStop(0, 'rgba(255,255,255,0.4)');
        highlightGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = highlightGrad;
        this.drawRoundedRect(ctx, -w*0.35, -h*0.4, w*0.7, h*0.3, currentRadius*0.5);
        ctx.fill();

        // Glow (more subtle and cute)
        if (this.type === BLOCK_TYPE.EXPLOSIVE) {
            ctx.shadowColor = '#ff4444';
            ctx.shadowBlur = 10 + Math.sin(Date.now() * 0.01) * 5;
            this.drawRoundedRect(ctx, -w/2, -h/2, w, h, radius);
            ctx.fill();
        } else if (this.type === BLOCK_TYPE.BONUS) {
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 8 + Math.sin(Date.now() * 0.01) * 4;
            this.drawRoundedRect(ctx, -w/2, -h/2, w, h, radius);
            ctx.fill();
        }
        ctx.shadowBlur = 0;

        // Hit flash overlay
        if (this.hitFlash > 0) {
            ctx.globalAlpha = this.hitFlash * 0.7;
            this.drawRoundedRect(ctx, -w/2, -h/2, w, h, radius);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.globalAlpha = 1;
        }

        // Cracks (softer)
        if (this.crackLevel >= 1) {
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-w*0.2, -h*0.3);
            ctx.lineTo(w*0.1, h*0.1);
            ctx.stroke();
        }

        if (this.crackLevel >= 2) {
            ctx.beginPath();
            ctx.moveTo(w*0.3, -h*0.4);
            ctx.lineTo(-w*0.1, h*0.2);
            ctx.stroke();
        }

        // Icons (削除)

        // HP bar (more integrated)
        if (this.hp < this.maxHp) {
            const hpRatio = this.hp / this.maxHp;
            const barW = w * 0.6;
            const barH = 5;
            const barY = h/2 - 10;
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            this.drawRoundedRect(ctx, -barW/2, barY, barW, barH, 2);
            ctx.fill();
            ctx.fillStyle = hpRatio > 0.5 ? '#6ee7b7' : '#fcd34d';
            this.drawRoundedRect(ctx, -barW/2, barY, barW * hpRatio, barH, 2);
            ctx.fill();
        }

        ctx.restore();
    }

    drawRoundedRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    lerpColor(c1, c2, t) {
        const r1 = parseInt(c1.slice(1, 3), 16);
        const g1 = parseInt(c1.slice(3, 5), 16);
        const b1 = parseInt(c1.slice(5, 7), 16);
        const r2 = parseInt(c2.slice(1, 3), 16);
        const g2 = parseInt(c2.slice(3, 5), 16);
        const b2 = parseInt(c2.slice(5, 7), 16);
        const r = Math.round(r1 + (r2 - r1) * t);
        const g = Math.round(g1 + (g2 - g1) * t);
        const b = Math.round(b1 + (b2 - b1) * t);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }
}

// ============================================================
// Game Class
// ============================================================
class Game {
    constructor() {
        // Canvas
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');

        // Audio
        this.audio = new AudioManager();

        // Grid config
        this.cols = 7;
        this.rows = 9;
        this.blockSize = 50;
        this.blockGap = 5;
        this.gridOffsetX = 0;
        this.gridOffsetY = 0;

        // Game state
        this.blocks = [];
        this.particles = [];
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.comboTimer = 0;
        this.comboTimeout = 1.0; // 1秒
        this.chainCount = 0;
        this.isRunning = false;
        this.isPaused = false;
        this.lastTime = 0;

        // Fever
        this.feverGauge = 0;
        this.feverMax = 15; // 15コンボでフィーバー
        this.isFever = false;
        this.feverTimer = 0;
        this.feverDuration = 8; // 8秒間

        this.gameMode = GAME_MODE.NORMAL;

        // Auto damage timer
        this.autoDamageTimer = 0;
        this.autoDamageInterval = 3; // 3秒ごと

        // Chain processing queue
        this.chainQueue = [];
        this.chainDelay = 0;
        this.chainDelayInterval = 0.15; // リズムよく、少しずつ連鎖させるための間隔

        // Slow motion
        this.slowMotion = false;
        this.slowMotionTimer = 0;

        // Punch alternation
        this.punchSide = 0; // 0 = left, 1 = right

        // Character scale
        this.charScale = 1.0;
        this.charScaleBase = 1.0;

        // High score
        this.highScore = parseInt(localStorage.getItem('pokopoko_highscore') || '0');

        // Bind
        this.gameLoop = this.gameLoop.bind(this);
        this.handleInput = this.handleInput.bind(this);

        this.init();
    }

    init() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Input events (long press support)
        this.isPointerDown = false;
        this.pointerX = 0;
        this.pointerY = 0;
        this.canvas.addEventListener('pointerdown', this.handleInput);
        this.canvas.addEventListener('pointermove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.pointerX = e.clientX - rect.left;
            this.pointerY = e.clientY - rect.top;
        });
        window.addEventListener('pointerup', () => this.isPointerDown = false);
        window.addEventListener('pointercancel', () => this.isPointerDown = false);
        // right click/long press context menu prevention
        this.canvas.addEventListener('contextmenu', e => e.preventDefault());
        this.canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });

        // UI events
        document.getElementById('start-btn').addEventListener('click', () => this.startGame());
        document.getElementById('pause-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('resume-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('quit-btn').addEventListener('click', () => this.quitToTitle());

        // Show high score on title
        this.updateTitleHighScore();
    }

    resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = window.innerWidth * dpr;
        this.canvas.height = window.innerHeight * dpr;
        this.canvas.style.width = window.innerWidth + 'px';
        this.canvas.style.height = window.innerHeight + 'px';
        this.ctx.scale(dpr, dpr);

        this.canvasWidth = window.innerWidth;
        this.canvasHeight = window.innerHeight;

        // Recalculate grid
        this.calculateGrid();
    }

    calculateGrid() {
        const headerH = 70;
        const characterH = 100;
        const availableW = this.canvasWidth - 20;
        const availableH = this.canvasHeight - headerH - characterH - 20;

        this.blockSize = Math.min(
            Math.floor((availableW - (this.cols - 1) * this.blockGap) / this.cols),
            Math.floor((availableH - (this.rows - 1) * this.blockGap) / this.rows),
            60
        );

        const gridW = this.cols * this.blockSize + (this.cols - 1) * this.blockGap;
        const gridH = this.rows * this.blockSize + (this.rows - 1) * this.blockGap;

        this.gridOffsetX = (this.canvasWidth - gridW) / 2;
        this.gridOffsetY = headerH + (availableH - gridH) / 2 + 10;
    }

    updateTitleHighScore() {
        document.getElementById('title-hs-value').textContent = this.highScore.toLocaleString();
    }

    // ========================
    // Game Flow
    // ========================
    startGame() {
        this.audio.init();
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.comboTimer = 0;
        this.chainCount = 0;
        this.feverGauge = 0;
        this.feverMax = 8; // 8連鎖でフィーバー（より頻繁に）
        this.isFever = false;
        this.feverTimer = 0;
        this.autoDamageTimer = 0;
        this.particles = [];
        this.chainQueue = [];
        this.slowMotion = false;
        this.slowMotionTimer = 0;
        this.charScale = 1.0;
        this.isPointerDown = false;
        this.dominoPressTimer = 0;
        this.crashPressTimer = 0;
        this.swipePressTimer = 0;
        this.updateCharacterScale();

        // Read game mode from UI
        const modeInput = document.querySelector('input[name="game-mode"]:checked');
        this.gameMode = modeInput ? modeInput.value : GAME_MODE.DOMINO;

        // Read sound mode from UI
        const soundInput = document.querySelector('input[name="sound-mode"]:checked');
        this.audio.soundMode = soundInput ? soundInput.value : 'normal';

        // モードに合わせてグリッドサイズをスマホ向けに調整
        if (this.gameMode === GAME_MODE.DOMINO) {
            this.cols = 1;
            this.rows = 11; // 縦に長く1列 (少し見やすく調整)
        } else {
            // クラッシュモード等 スマホ向けにブロックを少し大きく(列を減らす)
            this.cols = 6;
            this.rows = 8;
        }

        this.calculateGrid();
        
        // generateBlocksはstartGame内で1回だけ呼ぶ
        this.generateBlocks();

        // Switch screens
        document.getElementById('title-screen').classList.remove('active');
        document.getElementById('game-screen').classList.add('active');

        this.isRunning = true;
        this.isPaused = false;
        this.lastTime = performance.now();
        
        this.updateUI();
        requestAnimationFrame(this.gameLoop);
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        const pauseScreen = document.getElementById('pause-screen');

        if (this.isPaused) {
            document.getElementById('pause-score').textContent = this.score.toLocaleString();
            document.getElementById('pause-max-combo').textContent = this.maxCombo;
            pauseScreen.classList.add('active');
        } else {
            pauseScreen.classList.remove('active');
            this.lastTime = performance.now();
            requestAnimationFrame(this.gameLoop);
        }
    }

    quitToTitle() {
        this.isRunning = false;
        this.isPaused = false;
        document.getElementById('pause-screen').classList.remove('active');
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('title-screen').classList.add('active');
        document.getElementById('fever-overlay').classList.add('hidden');

        // Check high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('pokopoko_highscore', this.highScore.toString());
        }
        this.updateTitleHighScore();
    }

    // ========================
    // Block Generation
    // ========================
    generateBlocks() {
        this.blocks = [];
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const type = this.randomBlockType();
                const block = new Block(col, row, type);
                // 色を列(col)ごとに揃える (揃えて！)
                this.assignAlignedColor(block);
                this.blocks.push(block);
            }
        }
        // 内部補正
        this.applyChainBias();
    }

    // 全てのブロックを同じ色（かわいいピンク）にする
    assignAlignedColor(block) {
        if (block.type === BLOCK_TYPE.NORMAL) {
            // 全ブロック共通の色
            block.colors = ['#ff6b8a', '#ff3e6c'];
        }
    }

    randomBlockType() {
        return BLOCK_TYPE.NORMAL; // 特殊ブロック（爆弾・ダイヤ）は出現させない
    }

    // 内部補正：ブロック配置に連鎖が発生しやすくなるよう調整
    applyChainBias() {
        if (this.gameMode !== GAME_MODE.NORMAL) return;

        const normalBlocks = this.blocks.filter(b => b.type === BLOCK_TYPE.NORMAL && b.alive);
        // 約20%のブロックをHP=2に、約8%をHP=1にする
        for (const block of normalBlocks) {
            const r = Math.random();
            if (r < 0.08) {
                block.hp = 1;
            } else if (r < 0.28) {
                block.hp = 2;
                block.maxHp = 2;
            }
        }
    }

    refillBlocks() {
        // 上から新しいブロックを追加
        const occupiedPositions = new Set();
        this.blocks.forEach(b => {
            if (b.alive) occupiedPositions.add(`${b.gridX},${b.gridY}`);
        });

        let added = 0;
        const newBlocks = [];
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const key = `${col},${row}`;
                if (!occupiedPositions.has(key)) {
                    const type = this.randomBlockType();
                    const block = new Block(col, row, type);
                    block.spawnDelay = 0.1 + added * 0.03;
                    this.blocks.push(block);
                    newBlocks.push(block);
                    added++;
                }
            }
        }
        // 新しいブロックにも内部補正を適用
        if (this.gameMode === GAME_MODE.NORMAL) {
            for (const block of newBlocks) {
                if (block.type === BLOCK_TYPE.NORMAL) {
                    const r = Math.random();
                    if (r < 0.10) {
                        block.hp = 1;
                    } else if (r < 0.30) {
                        block.hp = 2;
                        block.maxHp = 2;
                    }
                }
            }
        }
    }

    // ========================
    // Input Handling
    // ========================
    handleInput(e) {
        if (!this.isRunning || this.isPaused) return;

        const rect = this.canvas.getBoundingClientRect();
        this.pointerX = e.clientX - rect.left;
        this.pointerY = e.clientY - rect.top;

        this.isPointerDown = true;

        if (this.gameMode === GAME_MODE.DOMINO) {
            // ドミノモードは gameLoop で押しっぱなしの処理を行うため、ここではタイマーをリセットしてすぐ壊れるようにする
            this.dominoPressTimer = 0;
            return;
        }

        if (this.gameMode === GAME_MODE.SWIPE) {
            // スワイプモードはなぞる処理をgameLoopで行うためタイマーリセットのみ
            this.swipePressTimer = 0;
            return;
        }

        // クラッシュモードは1回押すと同時に9つのまとまりを壊す (タップ処理)
        const tapX = this.pointerX;
        const tapY = this.pointerY;

        let nearestBlock = null;

        // 通常モード：タップ位置に最も近いブロック
        let nearestDist = Infinity;
        for (const block of this.blocks) {
            if (!block.alive || block.destroying || !block.spawned) continue;

            const bx = this.gridOffsetX + block.gridX * (this.blockSize + this.blockGap) + this.blockSize / 2;
            const by = this.gridOffsetY + block.gridY * (this.blockSize + this.blockGap) + this.blockSize / 2;

            const dist = Math.hypot(tapX - bx, tapY - by);
            if (dist < nearestDist) {
                nearestDist = dist;
                nearestBlock = block;
            }
        }

        if (!nearestBlock) return;

        // タップされた（またはターゲットになった）1ブロックにメインダメージ
        const affectedBlocks = [{ block: nearestBlock, dist: 0 }];

        // ダメージ適用（距離順）
        affectedBlocks.sort((a, b) => a.dist - b.dist);

        let damaged = false;
        for (const { block } of affectedBlocks) {
            const overkill = block.hit(1);

            // Sound based on HP state
            if (block.hp <= 0) {
                this.onBlockDestroyed(block, false);
            } else if (block.hp === block.maxHp - 1) {
                this.audio.playHit1();
            } else {
                this.audio.playHit2();
            }

            // Overkill distribution
            if (overkill > 0) {
                this.distributeOverkillDamage(block, overkill);
            }

            damaged = true;
        }

        if (damaged) {
            // Character punch animation
            this.triggerPunch();

            // Screen tap effect
            this.spawnTapEffect(tapX, tapY);
        }
    }

    // ========================
    // Block Destruction
    // ========================
    onBlockDestroyed(block, fromChain = false) {
        // Score
        let baseScore = 100;
        if (block.type === BLOCK_TYPE.BONUS) {
            baseScore = 500;
            this.audio.playBonus();
        } else if (block.type === BLOCK_TYPE.EXPLOSIVE) {
            this.audio.playExplosion();
        } else {
            this.audio.playBreak();
        }

        // Combo
        this.combo++;
        this.comboTimer = this.comboTimeout;
        if (this.combo > this.maxCombo) this.maxCombo = this.combo;

        // Combo sound
        this.audio.playCombo(this.combo);

        // Score multiplier
        const comboMultiplier = 1 + (this.combo * 0.1);
        const earnedScore = Math.floor(baseScore * comboMultiplier);
        this.score += earnedScore;

        // Fever gauge
        if (!this.isFever) {
            this.feverGauge = Math.min(this.feverMax, this.feverGauge + 1);

            // ゲージがたまるたびに画面が軽く揺れる演出
            const gameScreen = document.getElementById('game-screen');
            gameScreen.classList.add('screen-shake');
            setTimeout(() => gameScreen.classList.remove('screen-shake'), 80);

            if (this.feverGauge >= this.feverMax) {
                this.activateFever();
            }
        }

        // Block position for effects
        const bx = this.gridOffsetX + block.gridX * (this.blockSize + this.blockGap) + this.blockSize / 2;
        const by = this.gridOffsetY + block.gridY * (this.blockSize + this.blockGap) + this.blockSize / 2;
        
        // Particles (はじける！)
        const particleCount = this.isFever ? 25 : 15;
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 150 + Math.random() * 300;
            const size = 4 + Math.random() * 8;
            const life = 0.5 + Math.random() * 0.5;
            this.particles.push(new Particle(bx, by, block.colors[0], size, Math.cos(angle)*speed, Math.sin(angle)*speed, life));
        }

        // Character Growth (壊すたびに大きくなる！)
        this.charScale += 0.005; 
        if (this.charScale > 2.5) this.charScale = 2.5; 
        this.updateCharacterScale();

        // ドミノモード以外、またはドミノモードで全破壊された時のみ補充
        if (this.gameMode !== GAME_MODE.DOMINO) {
            this.spawnRefillBlock(block.gridX, block.gridY);
        }

        // Slow motion for satisfying hits
        if (this.combo >= 5 && this.combo % 5 === 0) {
            this.triggerSlowMotion(0.15);
            this.characterJump(); // 節目で大ジャンプ！
        } else if (this.combo % 3 === 0) {
            this.characterJump(true); // 小ジャンプ
        }

        // Chain: damage adjacent blocks
        const isExplosive = block.type === BLOCK_TYPE.EXPLOSIVE;
        
        if (this.gameMode === GAME_MODE.CRASH && !isExplosive) {
            // クラッシュモード：ドカンと同時に9要素(3x3)を破壊する（フィーバー中でも有効）
            if (!fromChain) {
                this.chainQueue.push({
                    sourceX: block.gridX,
                    sourceY: block.gridY,
                    range: 1,  // range 1 = 3x3の9マス
                    damage: 10,
                    delay: 0   // 同時に壊す
                });
            }
        } else if (this.gameMode === GAME_MODE.DOMINO && !isExplosive) {
            // ドミノモードは自動連鎖ではなく長押し処理に変更したため、ここでは何もしない
        } else if (this.gameMode === GAME_MODE.SWIPE && !isExplosive) {
            // スワイプモードは指でなぞったところだけ壊れるため、自動連鎖させない
        } else if (!this.isFever) {
            // フィーバー中ではない場合の爆弾や通常連鎖の処理
            if (isExplosive) {
                // 爆弾ブロック
                this.chainQueue.push({
                    sourceX: block.gridX,
                    sourceY: block.gridY,
                    range: 3,
                    damage: 10,
                    delay: 0.05
                });
            } else {
                // 通常モードの通常ブロック
                this.chainQueue.push({
                    sourceX: block.gridX,
                    sourceY: block.gridY,
                    range: 1,
                    damage: 10,
                    delay: this.chainDelayInterval
                });
            }
        }

        this.updateUI();
    }

    // 特定の場所に新しいブロックを降らせる
    spawnRefillBlock(gx, gy) {
        const type = this.randomBlockType();
        const block = new Block(gx, gy, type);
        this.assignAlignedColor(block);
        
        // 内部補正：補充されるブロックは少し壊れやすくしておく
        if (this.gameMode === GAME_MODE.NORMAL && block.type === BLOCK_TYPE.NORMAL) {
            const r = Math.random();
            if (r < 0.15) {
                block.hp = 1;
            } else if (r < 0.45) {
                block.hp = 2;
                block.maxHp = 2;
            }
        }

        // 下からパッと出るような演出
        block.spawnDelay = 0.05; 
        this.blocks.push(block);
    }

    processChainQueue(dt) {
        if (this.chainQueue.length === 0) return;

        this.chainDelay -= dt;
        if (this.chainDelay > 0) return;

        const chain = this.chainQueue.shift();
        this.chainDelay = chain.delay;

        const affected = [];
        for (const block of this.blocks) {
            if (!block.alive || block.destroying || !block.spawned) continue;

            const dx = Math.abs(block.gridX - chain.sourceX);
            const dy = Math.abs(block.gridY - chain.sourceY);

            if (chain.range === 0) {
                // rangeが0の場合は、その座標のブロックのみを対象とする（ドミノモード用）
                if (dx === 0 && dy === 0) affected.push(block);
            } else {
                // それ以外は従来通り、中心（自分）を除いた範囲内を対象とする
                if (dx === 0 && dy === 0) continue; 
                if (dx <= chain.range && dy <= chain.range) {
                    affected.push(block);
                }
            }
        }

        for (const block of affected) {
            // Fever mode: treat all HP as 1
            const damage = this.isFever ? block.hp : chain.damage;
            const overkill = block.hit(damage);

            if (block.hp <= 0) {
                this.chainCount++;
                this.onBlockDestroyed(block, true);

                // Chain count popup
                if (this.chainCount > 1 && this.chainCount % 3 === 0) {
                    const bx = this.gridOffsetX + block.gridX * (this.blockSize + this.blockGap) + this.blockSize / 2;
                    const by = this.gridOffsetY + block.gridY * (this.blockSize + this.blockGap) + this.blockSize / 2;
                    this.spawnChainPopup(bx, by, this.chainCount);
                }
            }

            if (overkill > 0) {
                this.distributeOverkillDamage(block, overkill);
            }
        }
    }

    distributeOverkillDamage(sourceBlock, overkillDamage) {
        // クラッシュモード等では余剰ダメージによる無限連鎖を防ぐ
        if (this.gameMode !== GAME_MODE.NORMAL) return;

        // 周囲のブロックに余剰ダメージを分配
        const neighbors = this.getNeighbors(sourceBlock.gridX, sourceBlock.gridY, 1);
        if (neighbors.length === 0) return;

        const damagePerBlock = Math.max(1, Math.floor(overkillDamage / neighbors.length));
        for (const neighbor of neighbors) {
            const overkill = neighbor.hit(damagePerBlock);
            if (neighbor.hp <= 0) {
                this.onBlockDestroyed(neighbor, true);
            }
        }
    }

    getNeighbors(gx, gy, range = 1) {
        return this.blocks.filter(b => {
            if (!b.alive || b.destroying) return false;
            const dx = Math.abs(b.gridX - gx);
            const dy = Math.abs(b.gridY - gy);
            return dx <= range && dy <= range && !(dx === 0 && dy === 0);
        });
    }

    // ========================
    // Fever System
    // ========================
    activateFever() {
        this.isFever = true;
        this.feverTimer = this.feverDuration;
        this.audio.playFeverStart();

        document.getElementById('fever-overlay').classList.remove('hidden');
        document.getElementById('fever-label').classList.add('active');

        // フィーバーでさらに巨大化
        this.charScale += 0.3;
        this.updateCharacterScale();

        // Screen shake
        document.getElementById('game-screen').classList.add('screen-shake');
        setTimeout(() => document.getElementById('game-screen').classList.remove('screen-shake'), 200);

        // Show fever popup
        this.showComboPopup('🔥 FEVER! 🔥');
    }

    deactivateFever() {
        this.isFever = false;
        this.feverGauge = 0;
        this.audio.playFeverEnd();

        document.getElementById('fever-overlay').classList.add('hidden');
        document.getElementById('fever-label').classList.remove('active');
    }

    // ========================
    // Stress Relief Systems
    // ========================
    processAutoDamage(dt) {
        // 自動破壊を停止：プレイヤーがポチポチするまで何もしない
        return;
    }

    checkRefill() {
        // ドミノモードは「全部壊れるまで」復活しない
        if (this.gameMode === GAME_MODE.DOMINO) {
            const aliveCount = this.blocks.filter(b => b.alive || b.destroying).length;
            if (aliveCount > 0) return;
            
            // 全て壊れたら再生成
            this.generateBlocks();
            return;
        }

        // 即時補充
        const occupied = new Set(this.blocks.filter(b => b.alive).map(b => `${b.gridX},${b.gridY}`));
        if (occupied.size < this.cols * this.rows) {
            for (let row = 0; row < this.rows; row++) {
                for (let col = 0; col < this.cols; col++) {
                    if (!occupied.has(`${col},${row}`)) {
                        this.spawnRefillBlock(col, row);
                    }
                }
            }
        }
    }

    // ========================
    // Effects
    // ========================
    spawnDestroyParticles(x, y, color) {
        const count = this.isFever ? 20 : 12;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
            const speed = 100 + Math.random() * 200;
            const size = 3 + Math.random() * 5;
            const life = 0.4 + Math.random() * 0.4;
            this.particles.push(new Particle(
                x, y, color, size,
                Math.cos(angle) * speed,
                Math.sin(angle) * speed,
                life
            ));
        }
    }

    spawnTapEffect(x, y) {
        // Ring effect particles
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            this.particles.push(new Particle(
                x, y, 'rgba(255,255,255,0.6)', 3,
                Math.cos(angle) * 80,
                Math.sin(angle) * 80,
                0.3, 0
            ));
        }
    }

    spawnScorePopup(x, y, score) {
        // 機能を停止
        return;
    }

    spawnChainPopup(x, y, chainCount) {
        const el = document.createElement('div');
        el.className = 'chain-popup';
        el.textContent = `POKO!`; // 数字ではなく感覚的な言葉に
        el.style.left = (x - 40) + 'px';
        el.style.top = (y - 20) + 'px';
        document.getElementById('effect-layer').appendChild(el);
        setTimeout(() => el.remove(), 1000);
    }

    showComboPopup(text) {
        const el = document.getElementById('combo-popup');
        el.textContent = text;
        el.classList.remove('hidden');
        el.classList.add('show');
        setTimeout(() => {
            el.classList.remove('show');
            setTimeout(() => el.classList.add('hidden'), 300);
        }, 1000);
    }

    triggerSlowMotion(duration) {
        this.slowMotion = true;
        this.slowMotionTimer = duration;
        document.getElementById('game-screen').classList.add('slow-motion');

        // Screen shake
        document.getElementById('game-screen').classList.add('screen-shake');
        setTimeout(() => document.getElementById('game-screen').classList.remove('screen-shake'), 150);
    }

    updateCharacterScale() {
        const char = document.getElementById('character');
        // ジャンプ中などのクラスを維持しつつスケールのみ変更
        char.style.transform = `scale(${this.charScale})`;
    }

    characterJump(isSmall = false) {
        // 全体のスケールを変えるコンテナではなく、中の.char-bodyをアニメーションさせる
        const charBody = document.querySelector('.char-body');
        if (!charBody) return;
        charBody.classList.remove('jump', 'jump-small');
        void charBody.offsetWidth; // reflow
        charBody.classList.add(isSmall ? 'jump-small' : 'jump');
    }

    triggerPunch() {
        const armId = this.punchSide === 0 ? 'char-arm-left' : 'char-arm-right';
        const arm = document.getElementById(armId);
        const punchClass = this.punchSide === 0 ? 'punch-left' : 'punch-right';

        arm.classList.remove('punch-left', 'punch-right');
        void arm.offsetWidth; // Force reflow
        arm.classList.add(punchClass);

        this.punchSide = 1 - this.punchSide;
        
        // 本体がぷるっと震える（スケールを崩さない）
        const char = document.getElementById('character');
        const shakeX = (Math.random()-0.5)*10;
        const shakeY = (Math.random()-0.5)*10;
        char.style.transform = `scale(${this.charScale}) translate(${shakeX}px, ${shakeY}px)`;
        // 50ms後に振動だけ戻す
        setTimeout(() => {
            char.style.transform = `scale(${this.charScale})`;
        }, 50);
    }

    // ========================
    // UI Update
    // ========================
    updateUI() {
        document.getElementById('score-display').textContent = this.score.toLocaleString();
        document.getElementById('combo-display').textContent = this.combo;

        const comboContainer = document.getElementById('combo-container');
        if (this.combo > 0) {
            comboContainer.classList.add('visible');
        } else {
            comboContainer.classList.remove('visible');
        }

        // Fever gauge
        const gaugePercent = (this.feverGauge / this.feverMax) * 100;
        document.getElementById('fever-gauge').style.width = gaugePercent + '%';

        // High score check (機能を無効化)
        /*
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('pokopoko_highscore', this.highScore.toString());
        }
        */
    }

    // ========================
    // Game Loop
    // ========================
    gameLoop(timestamp) {
        if (!this.isRunning || this.isPaused) return;

        let dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        dt = Math.min(dt, 0.05); // Cap delta time

        // Slow motion
        if (this.slowMotion) {
            this.slowMotionTimer -= dt;
            if (this.slowMotionTimer <= 0) {
                this.slowMotion = false;
                document.getElementById('game-screen').classList.remove('slow-motion');
            } else {
                dt *= 0.3;
            }
        }

        // Combo timer
        if (this.combo > 0) {
            this.comboTimer -= dt;
            if (this.comboTimer <= 0) {
                this.combo = 0;
                this.chainCount = 0;
                this.updateUI();
            }
        }

        // Fever timer
        if (this.isFever) {
            this.feverTimer -= dt;
            if (this.feverTimer <= 0) {
                this.deactivateFever();
            }
            // Update fever gauge as timer
            const gaugePercent = (this.feverTimer / this.feverDuration) * 100;
            document.getElementById('fever-gauge').style.width = gaugePercent + '%';
        }

        // Domino long press processing
        if (this.gameMode === GAME_MODE.DOMINO && this.isPointerDown) {
            // 全て復活するまで壊せないようにする
            const unspawnedCount = this.blocks.filter(b => !b.spawned).length;
            if (unspawnedCount === 0) {
                this.dominoPressTimer -= dt;
                if (this.dominoPressTimer <= 0) {
                    this.dominoPressTimer = 0.08; // ずっと押しっぱなしの時の消えるリズム

                    let maxGridY = -1;
                    let nearestBlock = null;
                    for (const block of this.blocks) {
                        if (!block.alive || block.destroying || !block.spawned) continue;
                        if (block.gridY > maxGridY) {
                            maxGridY = block.gridY;
                            nearestBlock = block;
                        }
                    }

                    if (nearestBlock) {
                        const overkill = nearestBlock.hit(1);
                        if (nearestBlock.hp <= 0) {
                            this.onBlockDestroyed(nearestBlock, false);
                        } else if (nearestBlock.hp === nearestBlock.maxHp - 1) {
                            this.audio.playHit1();
                        } else {
                            this.audio.playHit2();
                        }
                        if (overkill > 0) {
                            this.distributeOverkillDamage(nearestBlock, overkill);
                        }
                        this.triggerPunch();
                    }
                }
            }
        }

        // Swipe long press processing (指でなぞると壊れる)
        if (this.gameMode === GAME_MODE.SWIPE && this.isPointerDown) {
            this.swipePressTimer -= dt;
            if (this.swipePressTimer <= 0) {
                this.swipePressTimer = 0.03; // なぞって消えるスピード

                let nearestDist = Infinity;
                let nearestBlock = null;
                for (const block of this.blocks) {
                    if (!block.alive || block.destroying || !block.spawned) continue;
                    
                    const bx = this.gridOffsetX + block.gridX * (this.blockSize + this.blockGap) + this.blockSize / 2;
                    const by = this.gridOffsetY + block.gridY * (this.blockSize + this.blockGap) + this.blockSize / 2;
                    const dist = Math.hypot(this.pointerX - bx, this.pointerY - by);
                    
                    if (dist < nearestDist && dist < this.blockSize * 1.5) { // 広範囲過ぎる場合は弾く
                        nearestDist = dist;
                        nearestBlock = block;
                    }
                }

                if (nearestBlock) {
                    const overkill = nearestBlock.hit(1);
                    if (nearestBlock.hp <= 0) {
                        this.onBlockDestroyed(nearestBlock, false);
                    } else if (nearestBlock.hp === nearestBlock.maxHp - 1) {
                        this.audio.playHit1();
                    } else {
                        this.audio.playHit2();
                    }
                    if (overkill > 0) {
                        this.distributeOverkillDamage(nearestBlock, overkill);
                    }
                    this.triggerPunch();
                    this.spawnTapEffect(this.pointerX, this.pointerY);
                }
            }
        }

        // Process chain queue
        this.processChainQueue(dt);

        // Auto damage
        this.processAutoDamage(dt);

        // Update blocks
        for (const block of this.blocks) {
            block.update(dt);
        }

        // Clean up dead blocks
        this.blocks = this.blocks.filter(b => b.alive);

        // Check refill
        this.checkRefill();

        // Update particles
        for (const p of this.particles) {
            p.update(dt);
        }
        this.particles = this.particles.filter(p => !p.isDead);

        // Render
        this.render();

        requestAnimationFrame(this.gameLoop);
    }

    // ========================
    // Rendering
    // ========================
    render() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

        // Background
        this.drawBackground(ctx);

        // Grid background
        this.drawGridBG(ctx);

        // Blocks
        for (const block of this.blocks) {
            const x = this.gridOffsetX + block.gridX * (this.blockSize + this.blockGap) + this.blockSize / 2;
            const y = this.gridOffsetY + block.gridY * (this.blockSize + this.blockGap) + this.blockSize / 2;
            block.draw(ctx, x, y, this.blockSize, this.isFever);
        }

        // Particles
        for (const p of this.particles) {
            p.draw(ctx);
        }
    }

    drawBackground(ctx) {
        // Gradient background
        const grad = ctx.createLinearGradient(0, 0, this.canvasWidth, this.canvasHeight);
        grad.addColorStop(0, '#0a0a1a');
        grad.addColorStop(0.5, '#1a1040');
        grad.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

        // Fever background effect
        if (this.isFever) {
            const t = Date.now() * 0.001;
            ctx.globalAlpha = 0.08 + Math.sin(t * 3) * 0.04;
            const feverGrad = ctx.createRadialGradient(
                this.canvasWidth / 2, this.canvasHeight / 2, 0,
                this.canvasWidth / 2, this.canvasHeight / 2, this.canvasWidth
            );
            feverGrad.addColorStop(0, '#ff3e8a');
            feverGrad.addColorStop(1, '#a855f7');
            ctx.fillStyle = feverGrad;
            ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
            ctx.globalAlpha = 1;
        }
    }

    drawGridBG(ctx) {
        const gridW = this.cols * this.blockSize + (this.cols - 1) * this.blockGap;
        const gridH = this.rows * this.blockSize + (this.rows - 1) * this.blockGap;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;

        const padding = 10;
        const r = 16;
        const x = this.gridOffsetX - padding;
        const y = this.gridOffsetY - padding;
        const w = gridW + padding * 2;
        const h = gridH + padding * 2;

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
}

// ============================================================
// Initialize
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
    window.gameInstance = new Game();
});
