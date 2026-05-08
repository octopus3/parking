import { Car } from './car.js';
import { Input } from './input.js';
import { Renderer } from './renderer.js';
import { checkCollisions, checkParked } from './collision.js';
import { Scoring } from './scoring.js';
import { UI } from './ui.js';
import { levels } from './levels.js';

const canvas = document.getElementById('game-canvas');
const renderer = new Renderer(canvas);
const input = new Input();
const scoring = new Scoring();
const ui = new UI();

let car = null;
let currentLevel = null;
let gameState = 'idle';
let parkedTimer = 0;
let collisionFlashTimer = 0;
let lastTime = 0;
const FIXED_DT = 1 / 60;
let accumulator = 0;
const MAX_COLLISIONS = 5;
const PARKED_DURATION = 1.0;

ui.onStartLevel = (index) => {
    currentLevel = levels[index];
    car = new Car(
        currentLevel.car.x, currentLevel.car.y,
        currentLevel.car.heading,
        currentLevel.car.width, currentLevel.car.height
    );
    scoring.reset();
    gameState = 'playing';
    parkedTimer = 0;
    collisionFlashTimer = 0;
};

ui.onResume = () => { gameState = 'playing'; };
ui.onQuit = () => { gameState = 'idle'; };

function update(dt) {
    if (gameState !== 'playing') return;

    const inputState = input.getState();

    if (input.isPressed('Escape')) {
        gameState = 'paused';
        ui.showScreen('pause');
        return;
    }

    car.update(dt, inputState);
    scoring.update(dt, car);

    if (checkCollisions(car, currentLevel)) {
        if (scoring.addCollision()) {
            collisionFlashTimer = 0.15;
            car.velocity *= 0.3;
        }
        if (!currentLevel.sandbox && scoring.collisions >= MAX_COLLISIONS) {
            gameState = 'idle';
            ui.showResult(false, 0, scoring);
            return;
        }
    }

    if (collisionFlashTimer > 0) collisionFlashTimer -= dt;

    if (!currentLevel.sandbox && currentLevel.parkingSpot) {
        if (checkParked(car, currentLevel.parkingSpot)) {
        parkedTimer += dt;
        if (parkedTimer >= PARKED_DURATION) {
            gameState = 'idle';
            const stars = scoring.getStars(currentLevel.starThresholds);
            ui.showResult(true, stars, scoring);
        }
    } else {
        parkedTimer = 0;
    }
    }

    ui.updateHUD(scoring, car);
}

function render() {
    renderer.clear();
    if (!currentLevel || gameState === 'idle') return;

    renderer.drawLevel(currentLevel);
    if (currentLevel.parkingSpot) {
        const isAligned = car ? checkParked(car, currentLevel.parkingSpot) : false;
        renderer.drawParkingSpot(currentLevel.parkingSpot, isAligned);
    }

    if (car) {
        renderer.drawTireTracks(car.tireTrackPoints);
        renderer.drawCar(car, collisionFlashTimer > 0);
    }

    if (collisionFlashTimer > 0) renderer.drawCollisionFlash();
}

function gameLoop(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
    lastTime = timestamp;

    accumulator += dt;
    while (accumulator >= FIXED_DT) {
        update(FIXED_DT);
        accumulator -= FIXED_DT;
    }

    render();
    requestAnimationFrame(gameLoop);
}

lastTime = performance.now();
requestAnimationFrame(gameLoop);
