export class Car {
    constructor(x, y, heading, width, height) {
        this.x = x;
        this.y = y;
        this.heading = heading;
        this.width = width;
        this.height = height;
        this.velocity = 0;
        this.steerAngle = 0;
        this.gear = 1; // 1=forward, -1=reverse

        this.wheelbase = height * 0.65;
        this.maxSteerAngle = 35 * Math.PI / 180;
        this.maxSpeedForward = 150;
        this.maxSpeedReverse = 100;
        this.acceleration = 200;
        this.brakeForce = 350;
        this.friction = 80;
        this.steerSpeed = 3.0;

        this.tireTrackPoints = [];
        this.maxTrackPoints = 300;
    }

    update(dt, input) {
        if (input.gearToggle) {
            this.gear *= -1;
        }

        const targetSteer = input.steer * this.maxSteerAngle;
        const steerDiff = targetSteer - this.steerAngle;
        this.steerAngle += Math.sign(steerDiff) * Math.min(Math.abs(steerDiff), this.steerSpeed * dt);

        const speedFactor = 1 - 0.5 * (Math.abs(this.velocity) / this.maxSpeedForward);
        const effectiveSteer = this.steerAngle * speedFactor;

        if (input.throttle !== 0) {
            const direction = input.throttle > 0 ? this.gear : -this.gear;
            if (direction * this.velocity < 0) {
                this.velocity += direction * this.brakeForce * dt;
            } else {
                this.velocity += direction * this.acceleration * dt;
            }
        } else {
            if (Math.abs(this.velocity) < 5) {
                this.velocity = 0;
            } else {
                this.velocity -= Math.sign(this.velocity) * this.friction * dt;
            }
        }

        const maxSpeed = this.gear === 1 ? this.maxSpeedForward : this.maxSpeedReverse;
        this.velocity = Math.max(-this.maxSpeedReverse, Math.min(this.maxSpeedForward, this.velocity));

        if (Math.abs(effectiveSteer) > 0.001) {
            const turnRadius = this.wheelbase / Math.tan(effectiveSteer);
            const angularVelocity = this.velocity / turnRadius;
            this.heading += angularVelocity * dt;
        }

        this.x += this.velocity * Math.cos(this.heading) * dt;
        this.y += this.velocity * Math.sin(this.heading) * dt;

        this.heading = ((this.heading % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

        if (Math.abs(this.velocity) > 5) {
            const rearX = this.x - Math.cos(this.heading) * this.wheelbase * 0.4;
            const rearY = this.y - Math.sin(this.heading) * this.wheelbase * 0.4;
            this.tireTrackPoints.push({ x: rearX, y: rearY, age: 0 });
            if (this.tireTrackPoints.length > this.maxTrackPoints) {
                this.tireTrackPoints.shift();
            }
        }

        for (const p of this.tireTrackPoints) {
            p.age += dt;
        }
    }

    getCorners() {
        return getOBBCorners(this.x, this.y, this.height, this.width, this.heading);
    }

    reset(x, y, heading) {
        this.x = x;
        this.y = y;
        this.heading = heading;
        this.velocity = 0;
        this.steerAngle = 0;
        this.gear = 1;
        this.tireTrackPoints = [];
    }
}

export function getOBBCorners(cx, cy, w, h, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const hw = w / 2;
    const hh = h / 2;
    return [
        { x: cx + cos * (-hw) - sin * (-hh), y: cy + sin * (-hw) + cos * (-hh) },
        { x: cx + cos * hw - sin * (-hh), y: cy + sin * hw + cos * (-hh) },
        { x: cx + cos * hw - sin * hh, y: cy + sin * hw + cos * hh },
        { x: cx + cos * (-hw) - sin * hh, y: cy + sin * (-hw) + cos * hh },
    ];
}
