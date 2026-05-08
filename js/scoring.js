export class Scoring {
    constructor() {
        this.reset();
    }

    reset() {
        this.startTime = Date.now();
        this.elapsedTime = 0;
        this.directionChanges = 0;
        this.collisions = 0;
        this.lastGear = 1;
        this.collisionCooldown = 0;
    }

    update(dt, car) {
        this.elapsedTime = (Date.now() - this.startTime) / 1000;

        if (car.gear !== this.lastGear) {
            this.directionChanges++;
            this.lastGear = car.gear;
        }

        if (this.collisionCooldown > 0) {
            this.collisionCooldown -= dt;
        }
    }

    addCollision() {
        if (this.collisionCooldown <= 0) {
            this.collisions++;
            this.collisionCooldown = 0.5;
            return true;
        }
        return false;
    }

    getStars(thresholds) {
        const timeStar = this.getMetricStar(this.elapsedTime, thresholds.time);
        const shiftStar = this.getMetricStar(this.directionChanges, thresholds.directionChanges);
        const collStar = this.getMetricStar(this.collisions, thresholds.collisions);
        return Math.min(timeStar, shiftStar, collStar);
    }

    getMetricStar(value, thresholds) {
        if (value <= thresholds[2]) return 3;
        if (value <= thresholds[1]) return 2;
        if (value <= thresholds[0]) return 1;
        return 1;
    }

    formatTime() {
        const mins = Math.floor(this.elapsedTime / 60);
        const secs = Math.floor(this.elapsedTime % 60);
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
}
