import { audio } from "../audio";
import { c, canvas, currentLevel, kosnice, kuce, kum,milorad,platforms,
     player, popovi, selectLevel,  traktori, trees,zvoni} from "../canvas";
import { state } from "../Podaci/State";
import { collisionTop, hitBottomOfPlatform, hitSideOfPlatform, isOnTopOfPlatform, isOnTopOfPlatformCircle, objectsTouch, zvoneTouch } from "../utils";
import { PlatformCollisionDetection } from "./CollisionDetections";
import { drawText, handleDialogues, handleSceneMovement } from "./Funkcije";
import { HandlePlatformsWhenLeftPressed, HandlePlatformsWhenRightPressed } from "./HandlePlatformsWhenLeftPressed";
import { moveAllLeft, moveAllRight, moveTraktoriLeft, moveTreesLeft } from "./MoveFunctions";
import { SpriteJump } from "./SpriteJump";
import { SpriteShooting } from "./SpriteShooting";
import { updateAll } from "./UpdateFunctions";

let animationIdLevel1;

export function animate() {

  state.playerCounter++;
  state.hitSide = false;
   
    if(state.firstPlay)
    handleSceneMovement(state.playerCounter, platforms, trees, traktori, kosnice,
      kuce, popovi, zvoni, milorad, player, state.keys 
    );

    animationIdLevel1 = requestAnimationFrame(animate);
 
    c.fillStyle = "white";
    c.fillRect(0, 0, canvas.width, canvas.height);

    updateAll();
      
    if(state.firstPlay)
        handleDialogues(state.playerCounter, c, drawText);
  
    if (state.game.disableUserInput) return;

    // scrolling code starts
    
    if (state.keys.right.pressed && state.player.position.x < 400) {
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && state.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    } else {
      state.player.velocity.x = 0;

      // scrolling code
      if (state.keys.right.pressed) {
        HandlePlatformsWhenRightPressed();

        if (!state.hitSide) {
          
          state.scrollOffset += state.player.speed;        
          moveAllLeft();
        }
      } else if (state.keys.left.pressed && state.scrollOffset > 0) {
          HandlePlatformsWhenLeftPressed();

          if (!state.hitSide) {
            state.scrollOffset -= player.speed;
            moveAllRight();
          }
      }
    }
    // platform collision detection
    PlatformCollisionDetection(state.platforms, state.fireFlowers);

      // lose condition
      if (state.player.position.y > canvas.height) {
        audio.die.play();
        
        //selectLevel(currentLevel);
        selectLevel(1);

      }
    // sprite switching
    SpriteShooting();

    SpriteJump();
  
} // animation loop ends

export function stopAnimate() {
  cancelAnimationFrame(animationIdLevel1);
  state.animating = false;
}



 