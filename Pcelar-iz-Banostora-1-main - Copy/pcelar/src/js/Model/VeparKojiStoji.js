import { createImage, createImageAsync, zvoneTouch } from "../utils.js";
import spriteGoombaLeft from "../../img/svinje/vepar.png";
import spriteGoombaRight from "../../img/svinje/vepar.png";
import { c } from "../canvas.js";
 

export class VeparKojiStoji {
    constructor({
       position,
       velocity,
       dodirujuSe = false,
       distance = {
         limit: 50,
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
       
       
       this.draw();
       if(!this.dodirujuSe){
         
       
       }
       
       this.distance.traveled += Math.abs(this.velocity.x);
   
       
   
     
     }
}
