import { canvas } from "./canvas";
import { GenericObject } from "./GenericObject";
import { images } from "./images";
import { Player } from "./Player";
import { state, stateFinalBoss } from "./Podaci/State";
import { createImage, createImageAsync } from "./utils";
import background from "../img/background.png";
import { Platform } from "./Platform";

import block from "../img/block.png";
import blockTri from "../img/blockTri.png";
import lgPlatform from "../img/lgPlatform.png";
import tPlatform from "../img/tPlatform.png";
import xtPlatform from "../img/xtPlatform.png";
import { createVepar } from "./Podaci/VeparData";
import { createHelena, createMicaYGaga, createMilica, createOgnjen } from "./Podaci/DecurlijaData";

 let blockTriImage 
  let blockImage  
  let lgPlatformImage 
  let tPlatformImage 
 let xtPlatformImage  
 


export async function initLevel2() {

  state.dosaoDoKraja = false;
  state.platforms.pop();
  //state.player = new Player();
  stateFinalBoss.keys = {
    right: {
      pressed: false,
    },
    left: {
      pressed: false,
    },
  };
  stateFinalBoss.scrollOffset = 0;
  state.currentLevel = 2;

  // state.game = {
  //   disableUserInput: false,
  // };

  blockTriImage = await createImageAsync(blockTri);
  blockImage = await createImageAsync(block);
  //lgPlatformImage = await createImageAsync(images.levels[2].lgPlatform);
  lgPlatformImage = await createImageAsync(lgPlatform);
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
  
  stateFinalBoss.pozadine = [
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

  platformsMap.forEach((symbol) => {
    switch (symbol) {
      case "md":
        stateFinalBoss.platforms.push(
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
        stateFinalBoss.platforms.push(
          new Platform({
            x: platformDistance - 2,
            y: canvas.height - lgPlatformImage.height,
            image: lgPlatformImage,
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
        stateFinalBoss.platforms.push(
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
        stateFinalBoss.platforms.push(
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