import { state, stateFinalBoss } from "../../Podaci/State";

export function moveAllLeft(){
   
    if(stateFinalBoss.brojacGotovogVepra < 200){
          return;
    }
    if(stateFinalBoss.brojacGotovogVepra >200 && stateFinalBoss.brojacGotovogVepra < 1350){
           moveHelenaLeft();
           moveMilicaLeft();
           moveOgnjenLeft();
           moveMicaYGagaLeft();
    }
   
 
}

export function moveHelenaLeft(){
     if(stateFinalBoss.helena){
        stateFinalBoss.helena.data.position.x -= 0.5;
     }
             
}

export function moveMilicaLeft(){
     if(stateFinalBoss.milica)
             stateFinalBoss.milica.data.position.x -= 0.5;
}

export function moveOgnjenLeft(){
     if(stateFinalBoss.ognjen)
             stateFinalBoss.ognjen.data.position.x -= 0.5;
}

export function moveMicaYGagaLeft(){
     if(stateFinalBoss.micaYGaga)
             stateFinalBoss.micaYGaga.data.position.x -= 0.5;
}