import type { EntityConfig, EntityType } from "../types";

export class Entity {

    private x:number;
    private y: number;
    private dx: number = 1;
    private dy: number = 1
    private context: CanvasRenderingContext2D;
    private canvas: HTMLCanvasElement;
    private config: EntityConfig;

    private entityMap:Record<EntityType, string> = {
        'rock': '🪨',
        'paper': '📜',
        'scissors': '✂️'
    }


    constructor(canvas:HTMLCanvasElement, config:EntityConfig) {
        this.context = canvas.getContext('2d')!;
        this.config = config;
        this.canvas = canvas;
        this.x = config.initialX;
        this.y = config.initialY;
        this.animate();
    }


    setDirection(dx:number, dy:number) {
        this.dx = dx;
        this.dy = dy;
    }


    move() {
        this.x += this.dx;
        this.y += this.dy;

        if(this.x >= this.canvas.width) {
            this.setDirection(-this.dx, this.dy);
        } else if(this.y >= this.canvas.height) {
            this.setDirection(this.dx, -this.dy);
        } else if(this.x < 0) {
            this.setDirection(Math.abs(this.dx), this.dy);
        } else if(this.y < 0) {
            this.setDirection(this.dx, Math.abs(this.dy));
        }
    }


    animate():void {
        this.context.font = '12px Arial';
        this.context.fillStyle = 'black';
        this.context.strokeStyle = 'black';
        this.context.strokeText(this.entityMap[this.config.entityType], this.x, this.y);
    }


    moveToTarget(tx:number, ty: number) {
        let speed = .5;
        const dx = tx - this.x;
        const dy = ty - this.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        // If we're already at the target, do nothing
        if (dist < 0.1) return;

        // Move proportionally toward the target
        this.x += (dx / dist) * speed;
        this.y += (dy / dist) * speed;

        this.animate();
    }


    changeTo(newEntity: EntityType) {
        this.config.entityType = newEntity;
    }

    get configData():EntityConfig {
        return this.config;
    }

    get coordinates():{x:number, y:number} {
        return {x: this.x, y: this.y}
    }
}