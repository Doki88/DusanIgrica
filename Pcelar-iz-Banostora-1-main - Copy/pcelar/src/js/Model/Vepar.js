import { createImage, createImageAsync } from "../utils.js";
import spriteGoombaLeft from "../../img/svinje/vepar.png";
import spriteGoombaRight from "../../img/svinje/vepar.png";
import { c } from "../canvas.js";
import { canvas } from "../canvas.js";
import { gravity } from "../canvas.js";

export class Vepar {
    constructor({
       position,
       velocity,
       energy,
       distance = {
         limit: 50,
         limitY: 50,
         traveled: 0,
         levelNumber: 1,
         
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
      this.energy = 100;
       this.levelNumber = this.levelNumber;
       this.velocity = {
         x: velocity.x,
         y: velocity.y,
       };
       this.brojac = 0;
   
       this.width = 430;
       this.height = 250;
   
       this.sprites = {
         stand: {
           right: createImage(spriteGoombaRight),
           left: createImage(spriteGoombaLeft),
         },
       };
   
       this.currentSprite = this.sprites.stand.left;
   
       this.frames = 0;
   
       this.distance = distance;
     }
   
     draw() {
       
       c.drawImage(
         this.currentSprite,
         0,
         0,
         410,
         360,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update() {
       // this.frames++;
       // if (this.frames >= 58) this.frames = 0;

       this.brojac ++;

       this.draw();
       this.position.x += this.velocity.x;
       this.position.y += this.velocity.y;
   
    //    if (this.position.y + this.height + this.velocity.y <= canvas.height)
    //      this.velocity.y += gravity;
   
       // walk the goomba back and forth
       this.distance.traveled += Math.abs(this.velocity.x);
      
   
       if (this.distance.traveled > this.distance.limit) {
         this.distance.traveled = 0;
           
         this.velocity.x = -this.velocity.x;
       
        
         if (this.currentSprite === this.sprites.stand.left) {
           this.currentSprite = this.sprites.stand.right;
         } else {
           this.currentSprite = this.sprites.stand.left;
         } 
       }
     
       
       if(this.position.y < 200){
          this.velocity.y = -this.velocity.y;
       }

        if(this.position.y >420){
          this.velocity.y = -this.velocity.y;
       }

       if(this.brojac > 500){
            this.brojac = 0;
           
       }
         
      



      if(this.brojac === 0){

        if(this.velocity.y === -11 || this.velocity.y === 11){
           this.velocity.y = 0;
           this.position.y = 415;
        }

        if(this.velocity.y === 0 ){
            if(this.velocity.x >0)
              this.velocity.y = 11;
            if(this.velocity.x <0)
              this.velocityx = -11;
        }
      }

     }
}
