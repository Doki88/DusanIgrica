import { Player } from "./Player.js";
import { animate, stopAnimate } from "./PomocneFunkcije/Animate.js";
import { init } from "./Init.js";
import { addDownListener } from "./PomocneFunkcije/AddDownListener.js";
import { addUpListener } from "./PomocneFunkcije/AddUpListener.js";
import { state, stateFinalBoss, statePodrum } from "./Podaci/State.js";
import { initLevel2 } from "./InitLevel2.js";
import { animateLevel2, stopAnimateLevel2 } from "./PomocneFunkcije/AnimateLevel2.js";
import { initPodrum } from "./Podrum/InitPodrum.js";
import { animatePodrum, stopAnimatePodrum } from "./Podrum/AnimatePodrum.js";
export const canvas = document.querySelector("canvas");
export const c = canvas.getContext("2d");

canvas.width = 1024;
canvas.height = 676;

let gravity = 1.5;
let player = new Player();

let lastKey;
let keys;

let backgroundImage;
let game;
let firstPlay = true;
let currentLevel = 1;

let dosaoDoCrkve = false;
let dosaoDoCrkveIsSet = false;

let dosaoDoKraja = false;
let dosaoDoKrajaIsSet = false;

export function selectLevel(currentLevel) {
   
  switch (currentLevel) {
    case 1:
      // Stop any Level 2 animation before starting Level 1
      
      stopAnimateLevel2();
      // stopAnimatePodrum();

      if (!state.animating) {
        console.log("Starting Level 1");
        startGame();
      }
      break;

    case 2:
      // Stop any Level 1 animation before starting Level 2
      stopAnimate();

      if (!stateFinalBoss.animating) {
        console.log("Starting Level 2");
        startGame2();
      }
      break;
    case 3:
        // Stop any Level 2 animation before starting Level 1
        
        stopAnimate();

        if (!statePodrum.animating) {
          console.log("Starting Level 3");
          startGame3();
        }
        break;

  }
}

let  playerCounter = 0;
let dosaoDoCrkveCounter = 0;
let dosaoDoKrajaCounter = 0;
let dolePritisnuto = false;

async function startGame() {

   state.currentLevel = 1;
  
  if(!statePodrum.animating)
    await init(); // wait until everything is loaded and created
  // else
  stopAnimatePodrum();

  if (!state.animating) {
    state.animating = true;
    animate();
  }
}

async function startGameReturn() {
  
   

  if (!state.animating) {
    state.animating = true;
    animate();
  }
}

async function startGame2() {
  stateFinalBoss.currentLevel = 2;
  await initLevel2(); // wait until everything is loaded and created

  if (!stateFinalBoss.animating) {
    stateFinalBoss.animating = true;
    animateLevel2();
  }    
}


async function startGame3() {
  statePodrum.currentLevel = 3;
  await initPodrum(); // wait until everything is loaded and created

  if (!statePodrum.animating) {
    statePodrum.animating = true;
    animatePodrum();
  }    
}


startGame();

setTimeout(() => {
  addDownListener()
  addUpListener()
}, 15); // 4 seconds delay

export { 
  gravity,playerCounter,dolePritisnuto, player, keys, game, firstPlay, dosaoDoCrkve, dosaoDoCrkveCounter, dosaoDoKraja, dosaoDoKrajaCounter,
    lastKey, currentLevel , dosaoDoCrkveIsSet, dosaoDoKrajaIsSet,
 };

export const imagesMap = {
  backgroundImage: backgroundImage,
   
  // ... all your image keys mapped to their loaded `Image` objects
};

