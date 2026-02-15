import { audio } from "../../audio";
import { c, canvas, selectLevel } from "../../canvas";
import { Particle } from "../../Particle";
import { state, stateFinalBoss } from "../../Podaci/State";
import { drawText } from "../../PomocneFunkcije/Funkcije";
import { updateParticles } from "../../PomocneFunkcije/UpdateFunctions";
 
  
   
// import { collisionTop, objectsTouch, zvoneTouch } from "../utils";
  
 
export function updateAll(){
      updatePozadine();
      updatePlatforms();
      updatePlayer();
      updateVepar();
      updateParticles();
      updateHelena();
      updateMilica();
      updateOgnjen();
      updateMicaYGaga();
}

export function updatePozadine(){
    
    stateFinalBoss.pozadine.forEach((genericObject) => {
        genericObject.update();
        genericObject.velocity.x = 0;
      });
}
 export function updatePlatforms(){     
   stateFinalBoss.platforms.forEach((platform) => {
        platform.update();
        platform.velocity.x = 0;
    });
 }


function updatePlayer(){
    state.player.update();
 }

function updateHelena(){
    stateFinalBoss.helena.data.update();
 }

function updateMilica(){
    stateFinalBoss.milica.data.update();
 }

function updateOgnjen(){
    stateFinalBoss.ognjen.data.update();
 }

function updateMicaYGaga(){
    stateFinalBoss.micaYGaga.data.update();
 }

  let brojacPogodaka = 0;
  

  function updateVepar(){
   
    if(stateFinalBoss.veparJeGotov)
      return;

    stateFinalBoss.vepar.data.update();
    
    state.particles.forEach((particle, particleIndex) => {
          if (
            particle.fireball &&
            particle.position.x + particle.radius >= stateFinalBoss.vepar.data.position.x &&
            particle.position.y + particle.radius >= stateFinalBoss.vepar.data.position.y &&
            particle.position.x - particle.radius <=
              stateFinalBoss.vepar.data.position.x + stateFinalBoss.vepar.data.width &&
            particle.position.y - particle.radius <=
              stateFinalBoss.vepar.data.position.y + stateFinalBoss.vepar.data.height
          ) {
            brojacPogodaka++;
           

            if(brojacPogodaka > 111) {
                
               brojacPogodaka = 0;
               
               if(stateFinalBoss.vepar.data.energy > 0)
                  stateFinalBoss.vepar.data.energy -=10;
            }
            for (let i = 0; i < 10; i++) {
              state.particles.push(
                new Particle({
                  position: {
                    x: stateFinalBoss.vepar.data.position.x + stateFinalBoss.vepar.data.width / 2,
                    y: stateFinalBoss.vepar.data.position.y + stateFinalBoss.vepar.data.height / 2,
                  },
                  velocity: {
                    x: (Math.random() - 0.5) * 7,
                    y: (Math.random() - 0.5) * 15,
                  },
                  radius: Math.random() * 3,
                })
              );
            }
            setTimeout(() => {
              //state.goombas.splice(index, 1);
              state.particles.splice(particleIndex, 1);
            }, 0);

            if(stateFinalBoss.vepar.data.energy === 0){
                stateFinalBoss.veparJeGotov = true;
                state.player.position.x = 78;
                state.player.currentSprite = state.player.sprites.stand.right;
            }
          }
        });
    
 }