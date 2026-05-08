export const levels = [
    {
        id: 'sandbox',
        name: '沙盒模式',
        description: '自由练习，无目标无限制',
        worldSize: { width: 800, height: 600 },
        sandbox: true,
        car: { x: 400, y: 300, heading: 0, width: 36, height: 72 },
        parkingSpot: null,
        walls: [
            { x: 0, y: 0, w: 800, h: 15 },
            { x: 0, y: 585, w: 800, h: 15 },
            { x: 0, y: 0, w: 15, h: 600 },
            { x: 785, y: 0, w: 15, h: 600 },
        ],
        obstacles: [
            { x: 200, y: 150, heading: Math.PI / 4, width: 36, height: 72, color: '#5a7a9a' },
            { x: 600, y: 450, heading: -Math.PI / 3, width: 36, height: 72, color: '#7a5a5a' },
            { x: 150, y: 450, heading: 0, width: 36, height: 72, color: '#5a9a5a' },
        ],
        parkingLines: [],
        roadLines: [
            { x1: 400, y1: 15, x2: 400, y2: 585 },
            { x1: 15, y1: 300, x2: 785, y2: 300 },
        ],
        starThresholds: null
    },
    {
        id: 'parallel',
        name: '侧方停车',
        description: '将车辆平行停入路边车位',
        worldSize: { width: 800, height: 600 },
        car: { x: 500, y: 200, heading: -Math.PI / 2, width: 36, height: 72 },
        parkingSpot: {
            x: 340, y: 380, width: 46, height: 100,
            heading: -Math.PI / 2,
            tolerance: { pos: 18, angle: 12 * Math.PI / 180 }
        },
        walls: [
            { x: 0, y: 0, w: 800, h: 20 },
            { x: 0, y: 580, w: 800, h: 20 },
            { x: 0, y: 0, w: 20, h: 600 },
            { x: 780, y: 0, w: 20, h: 600 },
            { x: 260, y: 460, w: 200, h: 20 },
        ],
        obstacles: [
            { x: 340, y: 260, heading: -Math.PI / 2, width: 36, height: 72, color: '#5a7a9a' },
            { x: 340, y: 500, heading: -Math.PI / 2, width: 36, height: 72, color: '#7a5a5a' },
        ],
        parkingLines: [
            { x1: 290, y1: 300, x2: 290, y2: 460 },
            { x1: 390, y1: 300, x2: 390, y2: 460 },
            { x1: 290, y1: 300, x2: 390, y2: 300 },
            { x1: 290, y1: 460, x2: 390, y2: 460 },
        ],
        roadLines: [
            { x1: 450, y1: 20, x2: 450, y2: 580, dashed: true },
        ],
        starThresholds: {
            time: [60, 40, 25],
            directionChanges: [10, 6, 3],
            collisions: [3, 1, 0]
        }
    },
    {
        id: 'reverse',
        name: '倒车入库',
        description: '将车辆垂直倒入车库',
        worldSize: { width: 800, height: 600 },
        car: { x: 550, y: 200, heading: -Math.PI / 2, width: 36, height: 72 },
        parkingSpot: {
            x: 300, y: 460, width: 46, height: 80,
            heading: -Math.PI / 2,
            tolerance: { pos: 16, angle: 10 * Math.PI / 180 }
        },
        walls: [
            { x: 0, y: 0, w: 800, h: 20 },
            { x: 0, y: 580, w: 800, h: 20 },
            { x: 0, y: 0, w: 20, h: 600 },
            { x: 780, y: 0, w: 20, h: 600 },
            { x: 200, y: 430, w: 10, h: 150 },
            { x: 390, y: 430, w: 10, h: 150 },
        ],
        obstacles: [
            { x: 150, y: 500, heading: 0, width: 36, height: 72, color: '#5a9a5a' },
            { x: 450, y: 500, heading: 0, width: 36, height: 72, color: '#9a8a5a' },
        ],
        parkingLines: [
            { x1: 210, y1: 430, x2: 210, y2: 580 },
            { x1: 390, y1: 430, x2: 390, y2: 580 },
            { x1: 210, y1: 430, x2: 390, y2: 430 },
        ],
        roadLines: [],
        starThresholds: {
            time: [50, 35, 20],
            directionChanges: [8, 5, 3],
            collisions: [3, 1, 0]
        }
    },
    {
        id: 'tpark',
        name: 'T字入库',
        description: '从横向道路转90°倒入垂直车位',
        worldSize: { width: 800, height: 600 },
        car: { x: 600, y: 230, heading: Math.PI, width: 36, height: 72 },
        parkingSpot: {
            x: 350, y: 440, width: 46, height: 90,
            heading: Math.PI / 2,
            tolerance: { pos: 18, angle: 12 * Math.PI / 180 }
        },
        walls: [
            { x: 0, y: 0, w: 800, h: 20 },
            { x: 0, y: 580, w: 800, h: 20 },
            { x: 0, y: 0, w: 20, h: 600 },
            { x: 780, y: 0, w: 20, h: 600 },
            { x: 20, y: 150, w: 760, h: 15 },
            { x: 20, y: 310, w: 280, h: 15 },
            { x: 420, y: 310, w: 360, h: 15 },
            { x: 300, y: 325, w: 15, h: 255 },
            { x: 385, y: 325, w: 15, h: 255 },
        ],
        obstacles: [
            { x: 240, y: 440, heading: Math.PI / 2, width: 36, height: 72, color: '#5a9a5a' },
            { x: 460, y: 440, heading: Math.PI / 2, width: 36, height: 72, color: '#9a8a5a' },
        ],
        parkingLines: [
            { x1: 315, y1: 325, x2: 315, y2: 580 },
            { x1: 385, y1: 325, x2: 385, y2: 580 },
            { x1: 315, y1: 325, x2: 385, y2: 325 },
        ],
        roadLines: [
            { x1: 20, y1: 230, x2: 780, y2: 230 },
        ],
        starThresholds: {
            time: [80, 55, 35],
            directionChanges: [12, 8, 4],
            collisions: [4, 2, 0]
        }
    }
];
