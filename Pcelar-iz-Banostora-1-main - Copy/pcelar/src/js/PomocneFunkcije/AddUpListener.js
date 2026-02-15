import { audio } from "../audio";
import { Particle } from "../Particle";
import { state } from "../Podaci/State";

export function addUpListener(){
 addEventListener("keyup", ({ keyCode }) => {
    if (state.game.disableUserInput || state.dosaoDoCrkve) return;

    switch (keyCode) {
      case 65:
        state.keys.left.pressed = false;
        break;

      case 83:
        break;

      case 68:
        state.keys.right.pressed = false;
        break;

      case 87:
        break;
       case 88:
        
          //dolePritisnuto = false;

         break;
       case 80:
        
          //selectLevel(1);

         break;
       case 32:  
          if (state.player.canShoot) {
            shootFireball();
            state.player.canShoot = false;
            setTimeout(() => {
              state.player.canShoot = true;
            }, 150); // small cooldown if you want
          }
        break;
    }
  });
}


function shootFireball() {

  state.player.shooting = true;

  if (state.lastKey === "right")
    state.player.currentSprite = state.player.sprites.shoot.fireFlower.right;
  else
    state.player.currentSprite = state.player.sprites.shoot.fireFlower.left;

  setTimeout(() => {
    state.player.shooting = false;
  }, 100);

  audio.fireFlowerShot.play();

  let velocity = 15;
  if (state.lastKey === "left") velocity = -velocity;

  state.particles.push(
    new Particle({
      position: {
        x: state.player.position.x + state.player.width / 2,
        y: state.player.position.y + state.player.height / 2,
      },
      velocity: { x: velocity, y: 0 },
      radius: 5,
      color: "red",
      fireball: true,
    })
  );
}
