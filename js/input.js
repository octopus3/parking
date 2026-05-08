export class Input {
    constructor() {
        this.keys = {};
        this.touches = {};
        this.gearTogglePressed = false;
        this._prevGearKey = false;

        window.addEventListener('keydown', e => { this.keys[e.code] = true; });
        window.addEventListener('keyup', e => { this.keys[e.code] = false; });

        document.querySelectorAll('.touch-btn').forEach(btn => {
            const action = btn.dataset.action;
            btn.addEventListener('touchstart', e => { e.preventDefault(); this.touches[action] = true; });
            btn.addEventListener('touchend', e => { e.preventDefault(); this.touches[action] = false; });
            btn.addEventListener('touchcancel', e => { this.touches[action] = false; });
        });
    }

    getState() {
        let throttle = 0;
        let steer = 0;

        if (this.keys['ArrowUp'] || this.keys['KeyW'] || this.touches['throttle']) throttle = 1;
        if (this.keys['ArrowDown'] || this.keys['KeyS'] || this.touches['brake']) throttle = -1;
        if (this.keys['ArrowLeft'] || this.keys['KeyA'] || this.touches['steer-left']) steer = -1;
        if (this.keys['ArrowRight'] || this.keys['KeyD'] || this.touches['steer-right']) steer = 1;

        const gearKey = !!(this.keys['Space'] || this.touches['gear']);
        this.gearTogglePressed = gearKey && !this._prevGearKey;
        this._prevGearKey = gearKey;

        return { throttle, steer, gearToggle: this.gearTogglePressed };
    }

    isPressed(code) {
        return !!this.keys[code];
    }
}
