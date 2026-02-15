import { audio } from "../audio";
import { c, canvas, dosaoDoKrajaCounter, selectLevel } from "../canvas";
import { Particle } from "../Particle";
import { resetState, state } from "../Podaci/State";
import { collisionTop, objectsTouch, zvoneTouch } from "../utils";
import { stopAnimate } from "./Animate";
import { drawText, handleDecurlijaDialog, handleKumoviDialog } from "./Funkcije";

export function updateAll(){
      updatePozadine();
      updatePlatforms();
      updateTrees();
      updateTraktori();
      updateKosnice();
      updateKuce();
      updateParticles();
      updateFireFlowers();
      updateHedgehoges();
      updatePopovi();
      updateZvoni();
      updateMilorad();
      updateKumovi();
      updateVeparKojiStoji();
      updateKrmci();
      updatePlayer();
      updateDecurlija();
}

export function updatePozadine(){
    state.pozadine.forEach((genericObject) => {
        genericObject.update();
        genericObject.velocity.x = 0;
      });
}
 export function updatePlatforms(){
    

    state.platforms.forEach((platform) => {
        platform.update();
        platform.velocity.x = 0;
    });
 }

 export function updateTrees(){
    state.trees.forEach((tree) => {
        tree.update();
        tree.velocity.x = 0;
    });

 }

 export function updateTraktori(){
    state.traktori.forEach((traktor) => {
    if(state.firstPlay )
      traktor.update();
    else{
      if(!traktor.IsVladaOrNatasa)
              traktor.update();

    }
    traktor.velocity.x = 0;
  });
 }

 export function updateKosnice(){
    state.kosnice.forEach((kosnica) => {
        kosnica.update();
        kosnica.velocity.x = 0;
  });
 }

 export function updateKuce(){

    state.kuce.forEach((kuca) => {
 
        kuca.update();
        kuca.velocity.x = 0;
  });
 }

 export function updateParticles(){
    state.particles.forEach((particle, i) => {
        particle.update();
    
        if (
          particle.fireball &&
          (particle.position.x - particle.radius >= canvas.width ||
            particle.position.x + particle.radius <= 0)
        )
          setTimeout(() => {
            state.particles.splice(i, 1);
          }, 0);
      });
 }

 export function updateFireFlowers(){
    // mario obtains powerup
  state.fireFlowers.forEach((fireFlower, i) => {
    if (
      objectsTouch({
        object1: state.player,
        object2: fireFlower,
      })
    ) {
      audio.obtainPowerUp.play();
      //player.powerUps.fireFlower = true;
      setTimeout(() => {
        state.fireFlowers.splice(i, 1);
      }, 0);
    } else fireFlower.update();
  });
 }

 export function updateHedgehoges(){
     state.hedgehoges.forEach((hedgehoge, index) => {
        hedgehoge.update();
      });
 }

 function updatePopovi(){
     state.popovi.forEach((pop, index) => {
        pop.update();
      });
 }

 function updateZvoni(){

     state.zvoni.forEach((zvone, index) => {
           if ( !zvoneTouch({
            object1: state.player,
            object2: zvone,
          })
        ) {
           
            zvone.update();
        } else{
          if(!zvone.vidjen){
              audio.kozaMekece.play();
             
              
          } else{
               state.brojacMekatanja++;
          }
    
          if(state.brojacMekatanja === 222){
              audio.kozaMekece.play();
          }
    
           if(state.brojacMekatanja === 444){
              audio.kozaMekece.play();
          }
             
           zvone.vidjen = true;
          
        }
          
        });
 }

 function updateMilorad(){
     
      if(state.milorad){
          //console.log("milorad: " + state.milorad.data.position.x)
          if ( zvoneTouch({
            object1: state.player,
            object2: state.milorad.data,
          })
        ) 
          state.milorad.data.dodirujuSe = true;
        
          if(state.playerCounter > 8500){
              state.milorad.data.dodirujuSe = false;
    
          }
    
    
          if(state.firstPlay ){
             state.milorad.data.update();
             if(state.milorad.data.position.x < 1500 && state.milorad.data.position.x > 1300) 
                    audio.autoSvira.play();
          }
           
      }
 }

 function updateKumovi(){
      if(state.kum && state.kuma){
     
    if (state.firstPlay) {
      state.kum.data.update();
      state.kuma.data.update();
    }
 
    if(state.kum.data.position.x < 515 && !state.dosaoDoCrkveIsSet && state.firstPlay){
      
        state.dosaoDoCrkve = true;
        state.dosaoDoCrkveIsSet = true;
         
    }
    if (state.dosaoDoCrkve) {
         state.dosaoDoCrkveCounter++;
        state.keys.right.pressed = false;
        state.keys.left.pressed = false;
        state.player.velocity.x = 0;

        state.player.currentSprite = state.player.sprites.stand.right;
        if(state.firstPlay)
          handleKumoviDialog(state.dosaoDoCrkveCounter, c, drawText);
      }
      //treba 4000

       
      if (state.dosaoDoCrkveCounter > 6500) state.dosaoDoCrkve = false;
  
  }
 }

 function updateVeparKojiStoji(){
      if(state.veparKojiStoji.vepar){
        
         state.veparKojiStoji.vepar.update();
          
      }
 }

 async function updateDecurlija(){
     if(state.decurlija){
           state.decurlija.data.update();
           
          if(state.decurlija.data.position.x < 3800 && !state.dosaoDoKrajaIsSet){
          
          
            state.dosaoDoKraja = true;
            state.dosaoDoKrajaIsSet = true;
             
        }
    
         if (state.dosaoDoKraja) {
          
            state.dosaoDoKrajaCounter++;
            state.keys.right.pressed = false;
            state.keys.left.pressed = false;
            state.player.velocity.x = 0;
    
            state.player.currentSprite = state.player.sprites.stand.right;
               //handleKumoviDialog(state.dosaoDoCrkveCounter, c, drawText);
    
             
          }
    
          if (state.dosaoDoKrajaCounter > 222) {
    
            //dosaoDoKraja = false;
             state.keys.right.pressed = true;
             state.player.currentSprite = state.player.sprites.run.right;
             //player.position.x = 22;
          }

          if (state.dosaoDoKrajaCounter > 500) {            
              handleDecurlijaDialog(c);
          }

          //treba 3000
          if(state.dosaoDoKrajaCounter > 4800) {
              
              selectLevel(2);
              //resetState();
               
          }
           
    
          //  if (dosaoDoKrajaCounter > 380) {
    
          //    keys.right.pressed = false;
          //    player.currentSprite = player.sprites.stand.right;
          //    player.velocity.x = 0;
          //    player.position.x = 78;
          // }
          if(state.decurlija.data.position.x < 500){
                state.keys.right.pressed = false;
                state.player.currentSprite = state.player.sprites.stand.right;
                state.player.velocity.x = 0;
                state.player.position.x = 78;
                // state.dosaoDoKraja = false;
                // selectLevel(2)
          }
            
      }
 }

 function updateKrmci(){
      state.goombas.forEach((goomba, index) => {
        goomba.update();
      
        
        state.particles.forEach((particle, particleIndex) => {
          if (
            particle.fireball &&
            particle.position.x + particle.radius >= goomba.position.x &&
            particle.position.y + particle.radius >= goomba.position.y &&
            particle.position.x - particle.radius <=
              goomba.position.x + goomba.width &&
            particle.position.y - particle.radius <=
              goomba.position.y + goomba.height
          ) {
            for (let i = 0; i < 50; i++) {
              state.particles.push(
                new Particle({
                  position: {
                    x: goomba.position.x + goomba.width / 2,
                    y: goomba.position.y + goomba.height / 2,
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
              state.goombas.splice(index, 1);
              state.particles.splice(particleIndex, 1);
            }, 0);
          }
        });
    
        // goomba stomp squish / squash
        if (
          collisionTop({
            object1: state.player,
            object2: goomba,
          })
        ) {
          audio.goombaSquash.play();
    
          for (let i = 0; i < 50; i++) {
           state. particles.push(
              new Particle({
                position: {
                  x: goomba.position.x + goomba.width / 2,
                  y: goomba.position.y + goomba.height / 2,
                },
                velocity: {
                  x: (Math.random() - 0.5) * 7,
                  y: (Math.random() - 0.5) * 15,
                },
                radius: Math.random() * 3,
              })
            );
          }
          state.player.velocity.y -= 40;
          setTimeout(() => {
            state.goombas.splice(index, 1);
          }, 0);
        } else if (
          state.player.position.x + state.player.width >= goomba.position.x &&
          state.player.position.y + state.player.height >= goomba.position.y &&
          state.player.position.x <= goomba.position.x + goomba.width
        ) {
          // player hits goomba
          // lose fireflower / lose powerup
          if (state.player.powerUps.fireFlower) {
            state.player.invincible = true;
            state.player.powerUps.fireFlower = false;
            audio.losePowerUp.play();
    
            setTimeout(() => {
              state.player.invincible = false;
            }, 1000);
          } else if (!state.player.invincible) {
            audio.die.play();
            state.firstPlay = false;
            state.playerDied = true;
            stopAnimate();
            selectLevel(1);
           
          }
        }
      });
 }

 function updatePlayer(){
    state.player.update();
 }