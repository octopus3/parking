export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    clear() {
        this.ctx.fillStyle = '#3a3a3a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawLevel(level) {
        const ctx = this.ctx;

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        for (const line of level.parkingLines) {
            ctx.beginPath();
            ctx.moveTo(line.x1, line.y1);
            ctx.lineTo(line.x2, line.y2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#888888';
        ctx.lineWidth = 1;
        ctx.setLineDash([10, 10]);
        for (const line of level.roadLines) {
            ctx.beginPath();
            ctx.moveTo(line.x1, line.y1);
            ctx.lineTo(line.x2, line.y2);
            ctx.stroke();
        }
        ctx.setLineDash([]);

        ctx.fillStyle = '#555555';
        for (const wall of level.walls) {
            ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
        }

        for (const obs of level.obstacles) {
            this.drawCarShape(obs.x, obs.y, obs.width, obs.height, obs.heading, obs.color || '#5a7a9a');
        }
    }

    drawParkingSpot(spot, isAligned) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(spot.x, spot.y);
        ctx.rotate(spot.heading);
        ctx.strokeStyle = isAligned ? '#4aff4a' : '#ffaa00';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(-spot.height / 2, -spot.width / 2, spot.height, spot.width);
        ctx.setLineDash([]);

        ctx.fillStyle = isAligned ? 'rgba(74, 255, 74, 0.15)' : 'rgba(255, 170, 0, 0.1)';
        ctx.fillRect(-spot.height / 2, -spot.width / 2, spot.height, spot.width);
        ctx.restore();
    }

    drawTireTracks(points) {
        const ctx = this.ctx;
        for (let i = 1; i < points.length; i++) {
            const alpha = Math.max(0, 0.3 - points[i].age * 0.05);
            if (alpha <= 0) continue;
            ctx.strokeStyle = `rgba(40, 40, 40, ${alpha})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(points[i - 1].x, points[i - 1].y);
            ctx.lineTo(points[i].x, points[i].y);
            ctx.stroke();
        }
    }

    drawCar(car, collisionFlash) {
        const color = collisionFlash ? '#ff4444' : '#4a90d9';
        this.drawCarShape(car.x, car.y, car.width, car.height, car.heading, color);

        const ctx = this.ctx;
        ctx.save();
        ctx.translate(car.x, car.y);
        ctx.rotate(car.heading);

        const wheelW = 5, wheelH = 12;
        const axleY = car.width * 0.38;
        const frontX = car.height * 0.3;
        const rearX = -car.height * 0.3;

        ctx.fillStyle = '#222';
        ctx.save();
        ctx.translate(frontX, axleY);
        ctx.rotate(car.steerAngle);
        ctx.fillRect(-wheelH / 2, -wheelW / 2, wheelH, wheelW);
        ctx.restore();

        ctx.save();
        ctx.translate(frontX, -axleY);
        ctx.rotate(car.steerAngle);
        ctx.fillRect(-wheelH / 2, -wheelW / 2, wheelH, wheelW);
        ctx.restore();

        ctx.fillRect(rearX - wheelH / 2, axleY - wheelW / 2, wheelH, wheelW);
        ctx.fillRect(rearX - wheelH / 2, -axleY - wheelW / 2, wheelH, wheelW);

        if (car.gear === -1) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillRect(-car.height / 2, -car.width / 2 + 4, 4, car.width - 8);
        }

        ctx.restore();
    }

    drawCarShape(x, y, w, h, heading, color) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(heading);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(-h / 2, -w / 2, h, w, 4);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = 'rgba(200, 220, 255, 0.5)';
        ctx.fillRect(h / 2 - 14, -w / 2 + 4, 10, w - 8);
        ctx.restore();
    }

    drawCollisionFlash() {
        const ctx = this.ctx;
        ctx.fillStyle = 'rgba(255, 0, 0, 0.1)';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
}
