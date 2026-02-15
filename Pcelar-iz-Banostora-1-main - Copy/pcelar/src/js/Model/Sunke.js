import spriteFireFlower from "../../img/pozadine/sunkaPrva.png";
import spriteSunkaDruga from "../../img/pozadine/sunkaDruga.png";
import spriteVinoPrvo from "../../img/pozadine/vinoPrvo.png";
import spriteVinoDrugo from "../../img/pozadine/vinoDrugo.png";

import { c, canvas, gravity } from "../canvas.js";
import { createImage } from "../utils.js";
 
export class SunkaPrva {
  constructor({ position, velocity }) {
    this.position = {
      x: position.x,
      y: position.y,
    };

    this.velocity = {
      x: velocity.x,
      y: velocity.y,
    };

    this.width = 80;
    this.height = 70;

    this.image = createImage(spriteFireFlower);
  }

  draw() {
    c.drawImage(
      this.image,
      0,
      0,
      600,
      400,
      this.position.x,
      this.position.y,
      this.width,
      this.height
    );
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    if (this.position.y + this.height + this.velocity.y <= canvas.height)
      this.velocity.y += gravity;
  }
}

export class SunkaDruga {
  constructor({ position, velocity }) {
    this.position = {
      x: position.x,
      y: position.y,
    };

    this.velocity = {
      x: velocity.x,
      y: velocity.y,
    };

    this.width = 70;
    this.height = 50;

    this.image = createImage(spriteSunkaDruga);
  }

  draw() {
    c.drawImage(
      this.image,
      0,
      0,
      600,
      400,
      this.position.x,
      this.position.y,
      this.width,
      this.height
    );
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    if (this.position.y + this.height + this.velocity.y <= canvas.height)
      this.velocity.y += gravity;
  }
}

export class VinoPrvo {
  constructor({ position, velocity }) {
    this.position = {
      x: position.x,
      y: position.y,
    };

    this.velocity = {
      x: velocity.x,
      y: velocity.y,
    };

    this.width = 36;
    this.height = 45;

    this.image = createImage(spriteVinoPrvo);
  }

  draw() {
    c.drawImage(
      this.image,
      0,
      0,
      500,
      500,
      this.position.x,
      this.position.y,
      this.width,
      this.height
    );
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    if (this.position.y + this.height + this.velocity.y <= canvas.height)
      this.velocity.y += gravity;
  }
}

export class VinoDrugo {
  constructor({ position, velocity }) {
    this.position = {
      x: position.x,
      y: position.y,
    };

    this.velocity = {
      x: velocity.x,
      y: velocity.y,
    };

    this.width = 36;
    this.height = 45;

    this.image = createImage(spriteVinoDrugo);
  }

  draw() {
    c.drawImage(
      this.image,
      0,
      0,
      500,
      500,
      this.position.x,
      this.position.y,
      this.width,
      this.height
    );
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    if (this.position.y + this.height + this.velocity.y <= canvas.height)
      this.velocity.y += gravity;
  }
}

