import { Player } from "./Player";
import { createImage, createImageAsync } from "./utils";

import { canvas, pozadine } from "./canvas";
import { createKuce } from "./Podaci/KuceData";
import { GenericObject } from "./GenericObject";
import { createHedngehoges } from "./Podaci/HedgehogesData";
import { createKosnice } from "./Podaci/KosniceData";
import { createTrees } from "./Podaci/TreesData";
import { createTraktor } from "./Podaci/TraktorData";
import { images } from "./images";
import { createPlatforms } from "./Podaci/PlatformeData";
import { createFireFlowers } from "./Podaci/FireFlowerData";
import { createKrmad } from "./Podaci/KrmadData";
import { createPopovi } from "./Podaci/PopoviData";
import { createZvoni } from "./Podaci/ZvoniData";
import { createMilorad } from "./Podaci/MiloradData";
import { createKum, createKuma, createKumovi } from "./Podaci/KumoviData";
import { createVepar, createVeparKojiStoji } from "./Podaci/VeparData";
import { createDecurlija } from "./Podaci/DecurlijaData";
import { Platform } from "./Platform";
//import { createImagesForApp, stateImages } from "./CreateImages";

import platform from "../img/platform.png";
import hills from "../img/hills.png";
import background from "../img/background.png";
import platformSmallTall from "../img/platformSmallTall.png";
import block from "../img/block.png";
import blockTri from "../img/blockTri.png";
import platformSmall from "../img/platformSmall.png";
import mdPlatform from "../img/mdPlatform.png";
import lgPlatform from "../img/lgPlatform.png";
import tPlatform from "../img/tPlatform.png";
import xtPlatform from "../img/xtPlatform.png";
import tree1Sprite from "../img/tree1.png";
import tree2Sprite from "../img/tree2.png";
import tree3Sprite from "../img/tree3.png";
import tree4Sprite from "../img/tree4.png";
import tree5Sprite from "../img/tree5.png";
import tree6Sprite from "../img/tree6.png";
import tree7Sprite from "../img/tree7.png";
import tree8Sprite from "../img/tree8.png";

import kos2Sprite from "../img/kos2.png";
import kos4Sprite from "../img/kos4.png";
import kos5Sprite from "../img/kos5.png";

import motocultSprite from "../img/motocult.png";

import kuca1Sprite from "../img/kuce/kuca1.png";
import redKucaSprite from "../img/kuce/redKuca.png";
import redNovihIStarihKucaSprite from "../img/kuce/redNovihIStarihKuca.png";
import redKucaMesovitoSprite from "../img/kuce/redKucaMesovito.png";
import josJedanRedKucaSprite from "../img/kuce/josJedanRedKuca.png";
import kucicaSprite from "../img/kuce/kucica.png";
import kucicaSaOgradomSprite from "../img/kuce/kucicaSaOgradom.png";
import crkvaSprite from "../img/kuce/crkva.png";
import crkvaKatSprite  from "../img/kuce/crkvakat.png";
import skolaSprite from "../img/kuce/skola.png";
import traktorSprite from "../img/neutralci/traktor.png";
import zeleniAutoSprite from "../img/kuce/zeleniAuto.png";
import fordKaravanSprite from "../img/neutralci/caravanFord.png";
import traktorSaKrovSprite from "../img/kuce/traktorSaKrov.png";
import traktorImtSprite from "../img/kuce/traktorImtPng.png";
import kuruziSprite from "../img/neutralci/kuruzi1.png";
import zvoneSprite from "../img/neutralci/zvoneKozar.png";
import vucicSprite from "../img/neutralci/vucic.png";
import bingulaSprite from "../img/neutralci/bingula.png";
import erdevikDivosSprite from "../img/neutralci/erdevikDivos.png";
import natasaSprite from "../img/neutralci/natasa1.png";
import kutijaSprite from "../img/kuce/kutija.png";
import decurlijaSprite from "../img/neutralci/decurlija.png";
import bunarSprite from "../img/neutralci/bunar.png";
import kontejnerUskiSprite from "../img/neutralci/kontejnerUski.png";
import kontejnerSirokiSprite from "../img/neutralci/kontejnerSiroki.png";


 
import kuca2Sprite from "../img/kuce/kuca2.png";
import kuca3Sprite from "../img/kuce/kuca3.png";
import djedoviSprite from "../img/djedovi.png";
import lubeniceSprite from "../img/lubenice.png";
import { createLgPlatform, createTPlatform, createXtPlatform } from "./Factories/PlatformFactory";
import { platformsMap } from "./Podaci/PlatformsMap";
import { state, statePodrum } from "./Podaci/State";

 
 let backgroundImage;
 let platformImage;
let platformSmallTallImage;
let blockTriImage;
let platformSmallImage  
let  blockImage 
let lgPlatformImage  
 let tPlatformImage  
 let xtPlatformImage 
  let tree1Image 
 let tree2Image 
 let tree3Image  
 let tree4Image  
 let tree5Image  
 let tree6Image  
 let tree7Image 
 let tree8Image  

 let kos2Image  
 let kos4Image  
 let kos5Image  
 let motocultImage  
 let kuca1Image  
 let redKucaImage  
 let redNovihIStarihKucaImage  
 let redKucaMesovitoImage  
 let josJedanRedKucaImage  
 let kucicaImage 
 let kucicaSaOgradomImage  

 let kuca2Image 
 let kuca3Image  
 let djedoviImage  
 let lubeniceImage 
 let crkvaImage  
 let crkvaKatImage 
 let skolaImage 
 let traktorImage  
 let zeleniAutoImage 
let  fordKaravanImage 
 let traktorSaKrovImage  
 let traktorImtImage 
 let kuruzi1Image 
 let zvoneImage  
 let vucicImage 
 let bingulaImage 
 let erdevikDivosImage  
 let natasaImage 
 let kutijaImage  
 let decurlijaImage  
 let bunarImage  
 let kontejnerUskiImage  
 let kontejnerSirokiImage 
 

export async function init() {

  statePodrum.firstTime = true;
  state.player = new Player();
  state.keys = {
    right: {
      pressed: false,
    },
    left: {
      pressed: false,
    },
  };
  state.scrollOffset = 0;

  state.game = {
    disableUserInput: false,
  };

  await createImagesForApp();
  
  state.kuce = createKuce({
  canvas, lgPlatformImage, kuca1Image, redKucaImage, kucicaImage, kucicaSaOgradomImage,
  crkvaImage, kuca3Image, kuca2Image, djedoviImage, lubeniceImage, skolaImage, crkvaKatImage,
   redNovihIStarihKucaImage, redKucaMesovitoImage, josJedanRedKucaImage      
});

state.hedgehoges = createHedngehoges();

state.kosnice = createKosnice({
  canvas, lgPlatformImage,kos2Image, kos2Image, kos4Image, kos5Image 
 
  
});

state.trees = createTrees({
  canvas, lgPlatformImage, tree1Image, tree2Image,
   tree3Image, tree4Image, tree5Image, tree6Image, tree7Image, tree8Image, motocultImage,
     
});

state.traktori = createTraktor(traktorImage , kuruzi1Image, vucicImage, bingulaImage, natasaImage,
   fordKaravanImage, erdevikDivosImage    );
 

const mdPlatformImage = await createImageAsync(images.levels[2].mdPlatform);

state.platforms = createPlatforms( kutijaImage,traktorImtImage, traktorSaKrovImage, zeleniAutoImage,
  bunarImage, lgPlatformImage,tPlatformImage,kontejnerUskiImage,kontejnerSirokiImage, xtPlatformImage,

 );


state.fireFlowers = createFireFlowers();

state.goombas = createKrmad();
state.popovi = createPopovi();
state.zvoni  = createZvoni();
state.milorad = createMilorad();


 state.pozadine = [
    new GenericObject({
      x: -1,
      y: -1,
      image: backgroundImage, imageKey: 'backgroundImage'
    }),
   
  ];

state.vepar = createVepar();
state.veparKojiStoji = createVeparKojiStoji();
state.kum = createKum();
state.kuma = createKuma();
state.decurlija = createDecurlija();


state.player = new Player();

 const goombaWidth = 43.33;

  state.particles = [];

  state.pozadine = [
    new GenericObject({
      x: -1,
      y: -1,
      image:backgroundImage, imageKey: 'backgroundImage'
    }),
  ];
  
  state.scrollOffset = 0;

  drawPlatforms(platformsMap)

}

function drawPlatforms(platformsMap){

   let platformDistance = 0;

    platformsMap.forEach((symbol) => {
    switch (symbol) {
      case "lg":
        state.platforms.push(
          createLgPlatform(platformDistance, lgPlatformImage)
        );

        platformDistance += lgPlatformImage.width - 2;

        break;

      case "gap":
        platformDistance += 175;

        break;

      case "t":
        platforms.push(
          createTPlatform()
        );

        platformDistance += tPlatformImage.width - 2;

        break;

      case "xt":
        platforms.push(
           createXtPlatform(platformDistance)
        );

        platformDistance += xtPlatformImage.width - 2;

        break;
    }
  });
}

async function createImagesForApp() {
    
  backgroundImage = await createImageAsync(background);
  
  platformImage = await createImageAsync(platform);
  platformSmallTallImage = await createImageAsync(platformSmallTall);
  blockTriImage = await createImageAsync(blockTri);
  platformSmallImage = await createImageAsync(platformSmall);
  blockImage = await createImageAsync(block);
  lgPlatformImage = await createImageAsync(lgPlatform);
  tPlatformImage = await createImageAsync(tPlatform);
  xtPlatformImage = await createImageAsync(xtPlatform);
  tree1Image = await createImageAsync(tree1Sprite);
  tree2Image = await createImageAsync(tree2Sprite);
  tree3Image = await createImageAsync(tree3Sprite);
  tree4Image = await createImageAsync(tree4Sprite);
  tree5Image = await createImageAsync(tree5Sprite);
  tree6Image = await createImageAsync(tree6Sprite);
  tree7Image = await createImageAsync(tree7Sprite);
  tree8Image = await createImageAsync(tree8Sprite);

  kos2Image = await createImageAsync(kos2Sprite);
  kos4Image = await createImageAsync(kos4Sprite);
  kos5Image = await createImageAsync(kos5Sprite);
  motocultImage = await createImageAsync(motocultSprite);
  kuca1Image = await createImageAsync(kuca1Sprite);
  redKucaImage = await createImageAsync(redKucaSprite);
  redNovihIStarihKucaImage = await createImageAsync(redNovihIStarihKucaSprite);
  redKucaMesovitoImage = await createImageAsync(redKucaMesovitoSprite);
  josJedanRedKucaImage = await createImageAsync(josJedanRedKucaSprite);
  kucicaImage = await createImageAsync(kucicaSprite);
  kucicaSaOgradomImage = await createImageAsync(kucicaSaOgradomSprite);

  kuca2Image = await createImageAsync(kuca2Sprite);
  kuca3Image = await createImageAsync(kuca3Sprite);
  djedoviImage = await createImageAsync(djedoviSprite);
  lubeniceImage = await createImageAsync(lubeniceSprite);
  crkvaImage = await createImageAsync(crkvaSprite);
  crkvaKatImage = await createImageAsync(crkvaKatSprite);
  skolaImage = await createImageAsync(skolaSprite);
  traktorImage = await createImageAsync(traktorSprite);
  zeleniAutoImage = await createImageAsync(zeleniAutoSprite);
  fordKaravanImage = await createImageAsync(fordKaravanSprite);
  traktorSaKrovImage = await createImageAsync(traktorSaKrovSprite);
  traktorImtImage = await createImageAsync(traktorImtSprite);
  kuruzi1Image = await createImageAsync(kuruziSprite);
  zvoneImage = await createImageAsync(zvoneSprite);
  vucicImage = await createImageAsync(vucicSprite);
  bingulaImage = await createImageAsync(bingulaSprite);
  erdevikDivosImage = await createImageAsync(erdevikDivosSprite);
  natasaImage = await createImageAsync(natasaSprite);
  kutijaImage = await createImageAsync(kutijaSprite);
  decurlijaImage = await createImageAsync(decurlijaSprite);
  bunarImage = await createImageAsync(bunarSprite);
  kontejnerUskiImage = await createImageAsync(kontejnerUskiSprite);
  kontejnerSirokiImage = await createImageAsync(kontejnerSirokiSprite);
}