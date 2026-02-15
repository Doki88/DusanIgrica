import { state } from "../Podaci/State";
import { zvoneTouch } from "../utils";

export function moveAllLeft(){
    moveTreesLeft();
    moveTraktoriLeft();
    moveKosniceLeft();
    moveKuceLeft();
    movePozadineLeft();
    moveKrmciLeft();
    moveHedgehogesLeft();
    movePopoviLeft();
    moveZvoniLeft();
    moveMiloradLeft();
    moveKumoviLeft();
    moveVeparKojiStojiLeft();
    moveDecurlijaLeft();
    moveFireFlowersLeft();
    moveParticlesLeft();
}

export function moveTreesLeft(){
     state.trees.forEach((tree) => {
          tree.velocity.x = -state.player.speed;
        });
}

export function moveTraktoriLeft(){
     state.traktori.forEach((traktor) => {
        traktor.velocity.x = -state.player.speed;
     });
}

export function moveKosniceLeft(){
     state.kosnice.forEach((kosnica) => {
          kosnica.velocity.x = -state.player.speed;
    });
}

function moveKuceLeft(){
     state.kuce.forEach((kuca) => {
          kuca.velocity.x = -state.player.speed;
        });
}

function movePozadineLeft(){
       state.pozadine.forEach((genericObject) => {
          genericObject.velocity.x = -state.player.speed * 0.66;
        });
}

function moveKrmciLeft(){
     state.goombas.forEach((goomba) => {
            goomba.position.x -= state.player.speed;
        });
}

function moveHedgehogesLeft(){
       state.hedgehoges.forEach((hedgehoge) => {
              hedgehoge.position.x -= state.player.speed;
        });
}

function movePopoviLeft(){
         state.popovi.forEach((pop) => {
                pop.position.x -= state.player.speed;
            }); 
}

function moveZvoniLeft(){
           state.zvoni.forEach((zvone) => {
                if ( !zvoneTouch({
                    object1: state.player,
                    object2: zvone,
                  })
                ) 
                 zvone.position.x -= state.player.speed;
                 
            });
}

function moveMiloradLeft(){
    if(state.milorad)
        state.milorad.data.position.x -= state.player.speed;
}

function moveKumoviLeft(){
    if(state.kum && state.kuma){
             state.kum.data.position.x -= state.player.speed;
             state.kuma.data.position.x -= state.player.speed;
        }
}

function moveVeparKojiStojiLeft(){
     if(state.veparKojiStoji){
         state.veparKojiStoji.vepar.position.x -= state.player.speed;
     }
}

function moveDecurlijaLeft(){
        if(state.decurlija){
           state.decurlija.data.position.x -= state.player.speed;
        }
}

 
function moveFireFlowersLeft(){
           state.fireFlowers.forEach((fireFlower) => {
          fireFlower.position.x -= state.player.speed;
        });
}
    
function moveParticlesLeft(){
        state.particles.forEach((particle) => {
            particle.position.x -= state.player.speed;
        });
}


export function moveAllRight(){
     moveTreesRight();
     moveTraktoriRight();
     moveKosniceRight();
     moveKuceRight();
     movePozadineRight();
     moveKrmciRight();
     moveHedgehogesRight();
     movePopoviRight();
     moveZvoniRight();
     moveMiloradRight();
     moveKumoviRight();
     moveVeparKojiStojiRight();
     moveDecurlijaRigth();
     moveFireFlowersRight();
     moveParticlesRight();
}

function moveTreesRight() {
      state.trees.forEach((tree) => {
          tree.velocity.x = state.player.speed;
        });
}

function moveTraktoriRight() {
       state.traktori.forEach((traktor) => {
          traktor.velocity.x = state.player.speed;
        });
}

function moveKosniceRight() {
     state.kosnice.forEach((kosnica) => {
          kosnica.velocity.x = state.player.speed;
     });
}

function moveKuceRight() {
     state.kuce.forEach((kuca) => {
          kuca.velocity.x = state.player.speed;
     });
}

function movePozadineRight() {
     state.pozadine.forEach((genericObject) => {
          genericObject.velocity.x = state.player.speed * 0.66;
     });
}

function moveKrmciRight() {
       state.goombas.forEach((goomba) => {
          goomba.position.x += state.player.speed;
        });
}

function moveHedgehogesRight() {
        state.hedgehoges.forEach((hedgehoge) => {
          hedgehoge.position.x += state.player.speed;
        });
}

function movePopoviRight()    {
       state.popovi.forEach((pop) => {
            pop.position.x += state.player.speed;
        });
}

function moveZvoniRight() {
          state.zvoni.forEach((zvone) => {
            if ( !zvoneTouch({
                object1: state.player,
                object2: zvone,
              })
            )
           zvone.position.x += state.player.speed;
            
        });
}

function moveMiloradRight() {
     if(state.milorad.data)
           state.milorad.data.position.x += state.player.speed;
}

function moveKumoviRight() {
         if(state.kum && state.kuma){
             state.kum.data.position.x += state.player.speed;
             state.kuma.data.position.x += state.player.speed;
        }
}

function moveVeparKojiStojiRight() {
        if(state.veparKojiStoji){
             state.veparKojiStoji.vepar.position.x += state.player.speed;
        }

}

function moveDecurlijaRigth() {
      if(state.decurlija.data){
          state.decurlija.data.position.x += state.player.speed;
       }
}

function moveFireFlowersRight() {
        state.fireFlowers.forEach((fireFlower) => {
          fireFlower.position.x += state.player.speed;
        });
}

function moveParticlesRight() {
       state.particles.forEach((particle) => {
          particle.position.x += state.player.speed;
        });
}
       