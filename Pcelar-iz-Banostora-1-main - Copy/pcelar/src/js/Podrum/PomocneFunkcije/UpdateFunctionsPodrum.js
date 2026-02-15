import { audio } from "../../audio";
import { c, canvas, selectLevel } from "../../canvas";
import { Particle } from "../../Particle";
import { state, stateFinalBoss, statePodrum } from "../../Podaci/State";
import { drawText } from "../../PomocneFunkcije/Funkcije";
import { updateParticles } from "../../PomocneFunkcije/UpdateFunctions";
import { objectsTouch } from "../../utils";
 
  
   
// import { collisionTop, objectsTouch, zvoneTouch } from "../utils";
  
 
export function updateAll(){
      updatePozadine();
      updatePlatforms();
      updatePlayer();
    //   updateVepar();
      updateParticles();
      updateKobasice();
    //   updateHelena();
    //   updateMilica();
    //   updateOgnjen();
    //   updateMicaYGaga();
}

function updatePozadine(){
    
    statePodrum.pozadine.forEach((genericObject) => {
        genericObject.update();
        genericObject.velocity.x = 0;
      });
}
function updatePlatforms(){     
   statePodrum.platforms.forEach((platform) => {
        platform.update();
        platform.velocity.x = 0;
    });
 }

function updateKobasice(){
      statePodrum.kobasice.forEach((kobasica, i) => {
         if (
           objectsTouch({
             object1: state.player,
             object2: kobasica,
           })
         ) {
           audio.obtainPowerUp.play();
           //player.powerUps.fireFlower = true;
           setTimeout(() => {
             statePodrum.kobasice.splice(i, 1);
           }, 0);
         } else kobasica.update();
       });
 }

function updatePlayer(){
    state.player.update();
 }

 