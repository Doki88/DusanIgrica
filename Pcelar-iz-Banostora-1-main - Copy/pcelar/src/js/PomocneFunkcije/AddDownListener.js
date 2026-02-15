import { audio } from "../audio";
import { firstPlay, selectLevel } from "../canvas";
import { Particle } from "../Particle";
import { state, stateFinalBoss, statePodrum } from "../Podaci/State";

export function addDownListener(){
      addEventListener("keydown", (e) => {
    
        if(state.dosaoDoCrkve || state.dosaoDoKraja){
          state.keys.right.pressed = false;
          state.keys.left.pressed = false;
          
             state.player.currentSprite = state.player.sprites.stand.right;
    
        }
        if (state.game.disableUserInput || (state.dosaoDoCrkve && state.firstPlay) || state.dosaoDoKraja 
                || stateFinalBoss.veparJeGotov)
      {
        return;
      }
    
        switch (e.keyCode) {
          case 65:
            state.keys.left.pressed = true;
            state.lastKey = "left";
            break;
    
          case 83:
            break;
    
          case 68:
            state.keys.right.pressed = true;
            state.lastKey = "right";
            break;
    
          case 87:
            state.counter++;
            if (!e.repeat) {
              if (state.counter <= 2) {
                state.player.velocity.y -= 22;
              } else {
                state.counter = 0;
              }
    
              audio.fastSimpleChop.play();
    
              if (state.lastKey === "right" && !state.shooting)
                state.player.currentSprite =  state.player.sprites.jump.right;
              else state.player.currentSprite =  state.player.sprites.jump.left;
    
              if (!state.player.powerUps.fireFlower) break;
    
              if (state.lastKey === "right")
                state.player.currentSprite = state.player.sprites.jump.fireFlower.right;
              else state.player.currentSprite = state.player.sprites.jump.fireFlower.left;
    
              break;
            } else {
              state.counter = 0;
              break;
            }
    
          case 88:

              // selectLevel(2);
              // break;
              
              if(state.currentLevel === 1 && state.platforms[0].position.x < 323 &&
                state.platforms[0].position.x > 60 && !state.firstPlay
              )
              // if(state.currentLevel === 1 )
              {
                 state.lastPlayerX = state.player.position.x;
                 state.lastPlayerY = state.player.position.y;
                selectLevel(3);
              } else if(state.currentLevel === 3 && state.player.position.x > 748 &&
                   state.player.position.x <= 903 && state.player.position.y > 300 &&
                   state.player.position.y < 320
              ) {
                state.player.position.x = state.lastPlayerX;
                state.player.position.y = state.lastPlayerY;
                selectLevel(1);
              }
              
              
             
             break;
           case 80:

            
              selectLevel(3);
             break;
    
               case 75:
                  returnToLevel(1);
             break;
    
          // case 32:
          //   state.player.shooting = true;

          //   if (state.lastKey === "right")
          //       state.player.currentSprite =  state.player.sprites.shoot.fireFlower.right;
          //   else state.player.currentSprite =  state.player.sprites.shoot.fireFlower.left;
    
          //   setTimeout(() => {
          //     state.player.shooting = false;
          //   }, 100);
    
          //   audio.fireFlowerShot.play();
    
          //   let velocity = 15;
          //   if (state.lastKey === "left") velocity = -velocity;
    
          //   state.particles.push(
          //     new Particle({
          //       position: {
          //         x:  state.player.position.x +  state.player.width / 2,
          //         y:  state.player.position.y +  state.player.height / 2,
          //       },
          //       velocity: {
          //         x: velocity,
          //         y: 0,
          //       },
          //       radius: 5,
          //       color: "red",
          //       fireball: true,
          //     })
          //   );

          
            
          //   break;
        }
      });
}