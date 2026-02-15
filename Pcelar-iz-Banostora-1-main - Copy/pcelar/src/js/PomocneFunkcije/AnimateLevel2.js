import { audio } from "../audio";
import { c, canvas, currentLevel, kosnice, kuce, kum,milorad,platforms,
     player, popovi, selectLevel,  traktori, trees,zvoni} from "../canvas";
import { moveAllLeft } from "../FinalBoss/PomocneFunkcije/MoveFunctions";
import { updateAll } from "../FinalBoss/PomocneFunkcije/UpdateFunctions";
import { state, stateFinalBoss } from "../Podaci/State";
import { collisionTop, hitBottomOfPlatform, hitSideOfPlatform, isOnTopOfPlatform, isOnTopOfPlatformCircle, objectsTouch, zvoneTouch } from "../utils";
import { PlatformCollisionDetection } from "./CollisionDetections";
import { drawEnergyBars } from "./DrawEnergy";
import { handleVeparJeGotovDijalog } from "./Funkcije";
   
import { SpriteJump } from "./SpriteJump";
import { SpriteShooting } from "./SpriteShooting";
 
 
let frameCount = 0;
let animationIdLevel2;
let brojacDodira = 0;

export function animateLevel2() {

  state.playerCounter++;
  state.hitSide = false;
  state.firstPlay = false;
   
    if (objectsTouch({
                object1: stateFinalBoss.vepar.data,
                object2: state.player,
              })) {
                 brojacDodira++;
     }
    if(brojacDodira > 50 && !stateFinalBoss.veparJeGotov) {
        brojacDodira = 0;
        if(state.player.energy > 0)
          state.player.energy -= 10;
    } 

    animationIdLevel2 = requestAnimationFrame(animateLevel2);

    c.fillStyle = "white";
    c.fillRect(0, 0, canvas.width, canvas.height);

     
     updateAll();
     drawEnergyBars(c, state.player.energy, stateFinalBoss.vepar.data.energy);
     moveAllLeft();

    if(stateFinalBoss.veparJeGotov)
    {
        stateFinalBoss.brojacGotovogVepra++;

     }

    if(stateFinalBoss.veparJeGotov){
      state.player.currentSprite = state.player.sprites.stand.right;
       handleVeparJeGotovDijalog(c);
    }
     
      
    // if(state.firstPlay)
    //     handleDialogues(state.playerCounter, c, drawText);
  
    if (state.game.disableUserInput) return;

    // scrolling code starts
   
    if (state.keys.right.pressed && state.player.position.x < 900) {
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && stateFinalBoss.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    } else {
      state.player.velocity.x = 0;

      // scrolling code
       if (state.keys.right.pressed && state.player.position.x < 400) {
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && stateFinalBoss.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    
    }
     
    }
    // platform collision detection
    PlatformCollisionDetection(stateFinalBoss.platforms, stateFinalBoss.fireFlowers);

     
    // sprite switching
    SpriteShooting();

    SpriteJump();
  
} // animation loop ends

export function stopAnimateLevel2() {
  cancelAnimationFrame(animationIdLevel2);
  stateFinalBoss.animating = false;
}



 