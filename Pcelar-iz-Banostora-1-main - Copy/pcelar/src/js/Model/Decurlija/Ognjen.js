import { createImage, createImageAsync, zvoneTouch } from "../../utils.js";
import spriteGoombaLeft from "../../../img/neutralci/Ognjen.png";
import spriteGoombaRight from "../../../img/neutralci/Ognjen.png";
import { c } from "../../canvas.js";
 
export class Ognjen {
    constructor({
       position,
       velocity,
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
   
       this.width = 290;
       this.height = 290;
   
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
          390,
          390,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {
       
       
       this.draw();
       
       
       this.distance.traveled += Math.abs(this.velocity.x);
     }
}
