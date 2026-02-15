import { audio } from "../audio";
import { c, canvas, currentLevel, kosnice, kuce, kum,milorad,platforms,
     player, popovi, selectLevel,  traktori, trees,zvoni} from "../canvas";
 
 
import { state, stateFinalBoss, statePodrum } from "../Podaci/State";
import { PlatformCollisionDetection } from "../PomocneFunkcije/CollisionDetections";
import { handleVeparJeGotovDijalog } from "../PomocneFunkcije/Funkcije";
import { SpriteJump } from "../PomocneFunkcije/SpriteJump";
import { SpriteShooting } from "../PomocneFunkcije/SpriteShooting";
import { collisionTop, hitBottomOfPlatform, hitSideOfPlatform, isOnTopOfPlatform, isOnTopOfPlatformCircle, objectsTouch, zvoneTouch } from "../utils";
import { updateAll } from "./PomocneFunkcije/UpdateFunctionsPodrum";

    
 
 
 
let frameCount = 0;
let animationIdPodrum;
let brojacDodira = 0;

export function animatePodrum() {
  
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

    animationIdPodrum = requestAnimationFrame(animatePodrum);

    c.fillStyle = "white";
    c.fillRect(0, 0, canvas.width, canvas.height);

     
     updateAll();
     //drawEnergyBars(c, state.player.energy, stateFinalBoss.vepar.data.energy);
     //moveAllLeft();
      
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
    // } else {
    //   state.player.velocity.x = 0;

    //   // scrolling code
    //   if (state.keys.right.pressed) {
    //      HandleLevel2PlatformsWhenRightPressed();
        

    //       stateFinalBoss.scrollOffset += state.player.speed;        
          
         
    //   } else if (state.keys.left.pressed && stateFinalBoss.scrollOffset > 0) {
         
    //       HandleLevel2PlatformsWhenLeftPressed();
           
    //         stateFinalBoss.scrollOffset -= player.speed;
           
           
    //   }
    }
     
    }
    // platform collision detection
    PlatformCollisionDetection(statePodrum.platforms, statePodrum.kobasice);



     
    // sprite switching
    SpriteShooting();

    SpriteJump();
  
} // animation loop ends

export function stopAnimatePodrum() {
  cancelAnimationFrame(animationIdPodrum);
  statePodrum.animating = false;
}

 



 