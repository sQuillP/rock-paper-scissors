import "./style.css";
import { Entity } from "./entities/Entity";
import type { EntityType } from "./types";

const canvas = document.querySelector<HTMLCanvasElement>('#rock-paper-scissors');

if(!canvas) {
  throw new Error('Canvas is not here.');
}
const context = canvas!.getContext('2d');
if(!context) {
  throw new Error('game context not available');
}


const rect = canvas.getBoundingClientRect();
const dpr = window.devicePixelRatio || 1;

canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;
context?.scale(dpr, dpr);
canvas.style.width = `${rect.width}px`;
canvas.style.height = `${rect.height}px`;


window.onresize = ()=> {

}


const sprites:Entity[] = [];

let tx = 0;
let ty = 0

canvas.addEventListener('mousemove', (event) => {
  // tx = event.offsetX;
  // ty = event.offsetY
});

const beats:Record<EntityType, EntityType> = {
  'rock': 'scissors',
  'paper':'rock',
  'scissors':'paper'
}

const BASE = 900;
const COUNT = 50;

let uniqueEntities = new Set<EntityType>();

// Do whatever you need to setup the game.
function setup() {
  for(let i = 0; i< COUNT; i++) {
    sprites.push(new Entity(canvas!, {
      initialX:Math.random()*BASE, 
      initialY:Math.random()*BASE, 
      entityType:'rock'
    }));
  }
  for(let i = 0; i< COUNT; i++) {
    sprites.push(new Entity(canvas!, {
      initialX:Math.random()*BASE,
      initialY: Math.random()*BASE,
      entityType:'paper'
    }));
  }

  for(let i = 0; i< COUNT; i++) {
    sprites.push(new Entity(canvas!, {
      initialX:Math.random()*BASE,
      initialY: Math.random()* BASE,
      entityType:'scissors'
    }));
  }

}

function draw() {
  if(!canvas || !context) return;
  //clear out the canvas.
  // make things move
  context.clearRect(0, 0, canvas.width, canvas.height);
  let nearestSprite = null;

  //Loop over and find neighbors
  for(let i = 0; i< sprites.length; i++) {
    //some function to determine what the opponent is
    let currentEntity = sprites[i].configData.entityType;
    let dx = 0;
    let dy = 0;
    let mindistance = Infinity;
    uniqueEntities = new Set<EntityType>();

    for(let j = 0; j < sprites.length; j++) {
      let otherEntity = sprites[j].configData.entityType;
      uniqueEntities.add(otherEntity);
      //if current entity beats the other one, then move toward it.
      if(otherEntity === beats[currentEntity]) {
        let tx = Math.abs(sprites[i].coordinates.x - sprites[j].coordinates.x);
        let ty = Math.abs(sprites[i].coordinates.y - sprites[j].coordinates.y);
        if(Math.sqrt(tx*tx + ty*ty) < mindistance) {
          mindistance = Math.sqrt(tx*tx + ty*ty);
          dx = sprites[j].coordinates.x
          dy = sprites[j].coordinates.y
          nearestSprite = sprites[j];
        }
      }
    }

    

    if(mindistance <= 15 && nearestSprite) {
      nearestSprite.changeTo(sprites[i].configData.entityType);
      //play a nice tune.
    }

    sprites[i].moveToTarget(dx, dy);

    // Now that we've found the closest target, move towards it.

    //now we can find out how to transform the type of another
    
  }
  
  if(uniqueEntities.size <= 2) {
    console.log(uniqueEntities);
    return
  }
  requestAnimationFrame(draw);
  

}
setup()
draw();