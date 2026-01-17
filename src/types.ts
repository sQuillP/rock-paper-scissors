export type EntityType = 'rock' | 'paper' | 'scissors';

export interface EntityConfig {
    initialX:number;
    initialY:number;
    entityType: EntityType;
}