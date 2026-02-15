import { createImage, createImageAsync, zvoneTouch } from "../utils.js";
import spriteGoombaLeft from "../../img/neutralci/golf2.png";
import spriteGoombaRight from "../../img/neutralci/golf2.png";
import { c } from "../canvas.js";
import { canvas } from "../canvas.js";
import { gravity } from "../canvas.js";

export class Milorad {
    constructor({
       position,
       velocity,
       dodirujuSe = false,
       distance = {
         limit: 11000,
         traveled: 0,
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
   
       this.velocity = {
         x: velocity.x,
         y: velocity.y,
       };
   
       this.width = 450;
       this.height = 450;
   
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
          900,
          700,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {

       this.draw();
       if(!this.dodirujuSe){
         this.position.x += this.velocity.x;
          this.position.y += this.velocity.y;
       
       }
       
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
     }
}
