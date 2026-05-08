import { levels } from './levels.js';

export class UI {
    constructor() {
        this.state = 'menu';
        this.currentLevel = 0;
        this.unlockedLevels = [true, true, true, true];
        this.bestStars = [0, 0, 0, 0];
        this.onStartLevel = null;
        this.onStartSandbox = null;
        this.onResume = null;
        this.onQuit = null;

        this.screens = {
            menu: document.getElementById('menu-screen'),
            levels: document.getElementById('level-screen'),
            hud: document.getElementById('hud'),
            pause: document.getElementById('pause-screen'),
            result: document.getElementById('result-screen'),
        };

        this.loadProgress();
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('btn-start').onclick = () => this.showScreen('levels');
        document.getElementById('btn-sandbox').onclick = () => {
            this.currentLevel = 0;
            this.showScreen('hud');
            this.onStartLevel?.(0);
        };
        document.getElementById('btn-back-menu').onclick = () => this.showScreen('menu');
        document.getElementById('btn-pause').onclick = () => this.showScreen('pause');
        document.getElementById('btn-resume').onclick = () => {
            this.showScreen('hud');
            this.onResume?.();
        };
        document.getElementById('btn-quit').onclick = () => {
            this.showScreen('levels');
            this.onQuit?.();
        };
        document.getElementById('btn-retry').onclick = () => {
            this.showScreen('hud');
            this.onStartLevel?.(this.currentLevel);
        };
        document.getElementById('btn-next').onclick = () => {
            if (this.currentLevel < levels.length - 1) {
                this.currentLevel++;
                this.showScreen('hud');
                this.onStartLevel?.(this.currentLevel);
            } else {
                this.showScreen('levels');
            }
        };
        document.getElementById('btn-back-levels').onclick = () => this.showScreen('levels');
    }

    showScreen(name) {
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        this.screens[name].classList.add('active');
        this.state = name;

        if (name === 'levels') this.renderLevelList();
    }

    renderLevelList() {
        const list = document.getElementById('level-list');
        list.innerHTML = '';
        levels.forEach((level, i) => {
            if (level.sandbox) return;
            const card = document.createElement('div');
            card.className = 'level-card' + (this.unlockedLevels[i] ? '' : ' locked');
            card.innerHTML = `
                <div class="level-name">${level.name}</div>
                <div class="level-stars">${'★'.repeat(this.bestStars[i])}${'☆'.repeat(3 - this.bestStars[i])}</div>
            `;
            if (this.unlockedLevels[i]) {
                card.onclick = () => {
                    this.currentLevel = i;
                    this.showScreen('hud');
                    this.onStartLevel?.(i);
                };
            }
            list.appendChild(card);
        });
    }

    updateHUD(scoring, car) {
        document.getElementById('hud-time').textContent = scoring.formatTime();
        document.getElementById('hud-gear').textContent = car.gear === 1 ? 'D' : 'R';
        document.getElementById('hud-gear').style.color = car.gear === 1 ? '#4aff4a' : '#ff6b6b';
        document.getElementById('hud-collisions').textContent = `碰撞: ${scoring.collisions}`;
        document.getElementById('hud-shifts').textContent = `换挡: ${scoring.directionChanges}`;
        document.getElementById('hud-level').textContent = levels[this.currentLevel].name;
    }

    showResult(success, stars, scoring) {
        const title = document.getElementById('result-title');
        title.textContent = success ? '停车成功!' : '挑战失败';
        title.style.color = success ? '#4aff4a' : '#ff6b6b';

        document.getElementById('result-stars').textContent = success
            ? '★'.repeat(stars) + '☆'.repeat(3 - stars)
            : '';

        document.getElementById('result-stats').innerHTML = `
            用时: ${scoring.formatTime()}<br>
            换挡: ${scoring.directionChanges} 次<br>
            碰撞: ${scoring.collisions} 次
        `;

        const nextBtn = document.getElementById('btn-next');
        nextBtn.style.display = success && this.currentLevel < levels.length - 1 ? 'inline-block' : 'none';

        if (success) {
            if (stars > this.bestStars[this.currentLevel]) {
                this.bestStars[this.currentLevel] = stars;
            }
            if (this.currentLevel < levels.length - 1) {
                this.unlockedLevels[this.currentLevel + 1] = true;
            }
            this.saveProgress();
        }

        this.showScreen('result');
    }

    saveProgress() {
        localStorage.setItem('parking_progress', JSON.stringify({
            unlocked: this.unlockedLevels,
            stars: this.bestStars
        }));
    }

    loadProgress() {
        try {
            const data = JSON.parse(localStorage.getItem('parking_progress'));
            if (data && data.unlocked.length === levels.length) {
                this.unlockedLevels = data.unlocked;
                this.bestStars = data.stars;
            }
        } catch (e) {}
    }
}
