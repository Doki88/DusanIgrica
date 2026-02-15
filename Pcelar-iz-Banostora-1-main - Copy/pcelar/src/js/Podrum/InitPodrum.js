 
import { images } from ".././images";
 
import { state, stateFinalBoss, statePodrum } from ".././Podaci/State";
 
import background from "../../img/pozadine/podrum.png";
import { Platform } from "../Platform";

import block from "../../img/block.png";
import blockTri from "../../img/blockTri.png";
import lgPlatform from "../../img/lgPlatform.png";
import lgPlatformPodrumNovo from "../../img/pozadine/lgPlatformPodrumNovo.png";
import policePlatform from "../../img/pozadine/polica.png";
import burePlatform from "../../img/pozadine/bure.png";


import tPlatform from "../../img/tPlatform.png";
import xtPlatform from "../../img/xtPlatform.png";
import { createVepar } from "../Podaci/VeparData";
import { GenericObject } from "../GenericObject";
import { Player } from "../Player";
import { canvas } from "../canvas";
import { createImageAsync } from "../utils";
import { createHelena, createMicaYGaga, createMilica, createOgnjen } from "../Podaci/DecurlijaData";
import { createPlatforms } from "./Podaci/PlatformeDataPodrum";
import { createKobasice } from "./Podaci/KobasiceData";
 
let blockTriImage 
let blockImage  
let lgPlatformImage 
let tPlatformImage 
let xtPlatformImage  
let lgPlatformPodrumNovoImage
let policePlatformImage
let burePlatformImage


export async function initPodrum() {

  state.dosaoDoKraja = false;
  state.platforms.pop();
  state.bioUpodrumu = true;
  //state.player = new Player();
  state.player.position.y = 50;
  state.player.position.x =400;
  state.currentLevel = 3;
  statePodrum.keys = {
    right: {
      pressed: false,
    },
    left: {
      pressed: false,
    },
  };
  stateFinalBoss.scrollOffset = 0;

  // state.game = {
  //   disableUserInput: false,
  // };

  blockTriImage = await createImageAsync(blockTri);
  blockImage = await createImageAsync(block);
  //lgPlatformImage = await createImageAsync(images.levels[2].lgPlatform);
  lgPlatformImage = await createImageAsync(lgPlatform);
  lgPlatformPodrumNovoImage = await createImageAsync(lgPlatformPodrumNovo);
  policePlatformImage = await createImageAsync(policePlatform);
  burePlatformImage = await createImageAsync(burePlatform);

  tPlatformImage = await createImageAsync(tPlatform);
  xtPlatformImage = await createImageAsync(xtPlatform);
  const mountains = await createImageAsync(images.levels[2].mountains);
  const mdPlatformImage = await createImageAsync(images.levels[2].mdPlatform);

  stateFinalBoss.vepar =  createVepar();
  stateFinalBoss.helena = createHelena(); 
  stateFinalBoss.milica = createMilica();
  stateFinalBoss.ognjen = createOgnjen();
  stateFinalBoss.micaYGaga = createMicaYGaga();

  let backgroundImage = await createImageAsync(background);
  
  statePodrum.pozadine = [
      new GenericObject({
        x: -1,
        y: -1,
        image: backgroundImage, imageKey: 'backgroundImage'
      }),
     
    ];

  

  stateFinalBoss.scrollOffset = 0;

  

   const platformsMap = [
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
 
  ];

  let platformDistance = 0;

 
  statePodrum.platforms = createPlatforms(policePlatformImage,burePlatformImage, platformDistance);
  
  if(statePodrum.firstTime && statePodrum.kobasice.length === 0){
    statePodrum.kobasice = createKobasice();
    statePodrum.firstTime = false;
  }
    
  platformsMap.forEach((symbol) => {
    switch (symbol) {
      case "md":
        statePodrum.platforms.push(
          new Platform({
            x: platformDistance,
            y: canvas.height - mdPlatformImage.height,
            image: mdPlatformImage,
            block: true,
            text: platformDistance,
          })
        );

        platformDistance += mdPlatformImage.width - 3;

        break;
      case "lg":
        statePodrum.platforms.push(
          new Platform({
            x: platformDistance - 2,
            y: canvas.height - lgPlatformPodrumNovoImage.height,
            image: lgPlatformPodrumNovoImage,
            block: true,
            text: platformDistance,
          })
        );

        platformDistance += lgPlatformImage.width - 3;

        break;

      case "gap":
        platformDistance += 175;

        break;

      case "t":
        statePodrum.platforms.push(
          new Platform({
            x: platformDistance,
            y: canvas.height - tPlatformImage.height,
            image: tPlatformImage,
            block: true,
          })
        );

        platformDistance += tPlatformImage.width - 2;

        break;

      case "xt":
        statePodrum.platforms.push(
          new Platform({
            x: platformDistance,
            y: canvas.height - xtPlatformImage.height,
            image: xtPlatformImage,
            block: true,
            text: platformDistance,
          })
        );

        platformDistance += xtPlatformImage.width - 2;

        break;
    }

     


  });
}