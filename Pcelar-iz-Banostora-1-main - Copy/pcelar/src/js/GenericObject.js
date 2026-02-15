import { c } from "./canvas.js";

export class GenericObject {
  constructor({ x, y, image, kuca = true, imageKey, size, block = false, IsVladaOrNatasa = false, 
     IsOrtodoxChurch = false }) {
    this.position = {
      x,
      y,
    };

    this.IsVladaOrNatasa = IsVladaOrNatasa;
    this.IsOrtodoxChurch = IsOrtodoxChurch;

    this.velocity = {
      x: 0,
    };

    this.image = image;
    this.imageKey = imageKey;
    this.width = image.width;
    this.height = image.height;
    this.kuca = kuca;
    this.block = block;
  }

  draw() {
    
    c.drawImage(this.image, this.position.x, this.position.y);
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
  }
}
