import { getOBBCorners } from './car.js';

export function getAxes(corners) {
    const axes = [];
    for (let i = 0; i < corners.length; i++) {
        const next = corners[(i + 1) % corners.length];
        const edge = { x: next.x - corners[i].x, y: next.y - corners[i].y };
        const len = Math.sqrt(edge.x * edge.x + edge.y * edge.y);
        axes.push({ x: -edge.y / len, y: edge.x / len });
    }
    return axes;
}

function project(corners, axis) {
    let min = Infinity, max = -Infinity;
    for (const c of corners) {
        const p = c.x * axis.x + c.y * axis.y;
        if (p < min) min = p;
        if (p > max) max = p;
    }
    return { min, max };
}

export function testOBBCollision(cornersA, cornersB) {
    const axes = [...getAxes(cornersA).slice(0, 2), ...getAxes(cornersB).slice(0, 2)];
    for (const axis of axes) {
        const pA = project(cornersA, axis);
        const pB = project(cornersB, axis);
        if (pA.max < pB.min || pB.max < pA.min) return false;
    }
    return true;
}

export function rectToCorners(wall) {
    return [
        { x: wall.x, y: wall.y },
        { x: wall.x + wall.w, y: wall.y },
        { x: wall.x + wall.w, y: wall.y + wall.h },
        { x: wall.x, y: wall.y + wall.h },
    ];
}

export function checkCollisions(car, level) {
    const carCorners = car.getCorners();

    for (const wall of level.walls) {
        const wallCorners = rectToCorners(wall);
        if (testOBBCollision(carCorners, wallCorners)) return true;
    }

    for (const obs of level.obstacles) {
        const obsCorners = getOBBCorners(obs.x, obs.y, obs.height, obs.width, obs.heading);
        if (testOBBCollision(carCorners, obsCorners)) return true;
    }

    return false;
}

export function checkParked(car, spot) {
    const dx = car.x - spot.x;
    const dy = car.y - spot.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > spot.tolerance.pos) return false;

    let angleDiff = Math.abs(car.heading - spot.heading);
    angleDiff = Math.min(angleDiff, 2 * Math.PI - angleDiff);
    if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
    if (angleDiff > spot.tolerance.angle && Math.abs(angleDiff - Math.PI) > spot.tolerance.angle) return false;

    if (Math.abs(car.velocity) > 3) return false;

    return true;
}
