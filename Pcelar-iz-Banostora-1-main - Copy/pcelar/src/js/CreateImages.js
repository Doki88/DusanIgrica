import { createImageAsync } from "./utils";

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

 export const stateImages = {
   backgroundImage: {},
   platformImage:{},
   platformSmallTallImage:{},
   blockTriImage:{},
   platformSmallImage:{},  
   blockImage:{}, 
   lgPlatformImage:{},  
   tPlatformImage:{},  
   xtPlatformImage:{}, 
   tree1Image:{}, 
   tree2Image:{}, 
   tree3Image:{},  
   tree4Image:{},  
   tree5Image:{},  
   tree6Image:{},  
   tree7Image:{}, 
   tree8Image:{},  

   kos2Image:{},  
   kos4Image:{},  
   kos5Image:{},  
   motocultImage:{},  
   kuca1Image:{},  
   redKucaImage:{},  
   redNovihIStarihKucaImage:{},  
   redKucaMesovitoImage:{},  
   josJedanRedKucaImage:{},  
   kucicaImage:{}, 
   kucicaSaOgradomImage:{},  

   kuca2Image:{}, 
   kuca3Image:{},  
   djedoviImage:{},  
   lubeniceImage:{}, 
   crkvaImage:{},  
   crkvaKatImage:{}, 
   skolaImage:{}, 
   traktorImage:{},  
   zeleniAutoImage:{}, 
   fordKaravanImage:{}, 
   traktorSaKrovImage:{},  
   traktorImtImage:{}, 
   kuruzi1Image:{},
   zvoneImage:{},  
   vucicImage:{}, 
   bingulaImage:{}, 
   erdevikDivosImage :{}, 
   natasaImage:{}, 
   kutijaImage:{},  
   decurlijaImage:{},  
   bunarImage:{},  
   kontejnerUskiImage:{},  
   kontejnerSirokiImage:{}, 
    
 };

export async function createImagesForApp() {
    
  stateImages.backgroundImage = await createImageAsync(background);
  
  stateImages.platformImage = await createImageAsync(platform);
  stateImages.platformSmallTallImage = await createImageAsync(platformSmallTall);
  stateImages.blockTriImage = await createImageAsync(blockTri);
  stateImages.platformSmallImage = await createImageAsync(platformSmall);
  stateImages.blockImage = await createImageAsync(block);
  stateImages.lgPlatformImage = await createImageAsync(lgPlatform);
  stateImages.tPlatformImage = await createImageAsync(tPlatform);
  stateImages.xtPlatformImage = await createImageAsync(xtPlatform);
  stateImages.tree1Image = await createImageAsync(tree1Sprite);
  stateImages.tree2Image = await createImageAsync(tree2Sprite);
  stateImages.tree3Image = await createImageAsync(tree3Sprite);
  stateImages.tree4Image = await createImageAsync(tree4Sprite);
  stateImages.tree5Image = await createImageAsync(tree5Sprite);
  stateImages.tree6Image = await createImageAsync(tree6Sprite);
  stateImages.tree7Image = await createImageAsync(tree7Sprite);
  stateImages.tree8Image = await createImageAsync(tree8Sprite);

  stateImages.kos2Image = await createImageAsync(kos2Sprite);
  stateImages.kos4Image = await createImageAsync(kos4Sprite);
  stateImages.kos5Image = await createImageAsync(kos5Sprite);
  stateImages.motocultImage = await createImageAsync(motocultSprite);
  stateImages.kuca1Image = await createImageAsync(kuca1Sprite);
  stateImages.redKucaImage = await createImageAsync(redKucaSprite);
  stateImages.redNovihIStarihKucaImage = await createImageAsync(redNovihIStarihKucaSprite);
  stateImages.redKucaMesovitoImage = await createImageAsync(redKucaMesovitoSprite);
  stateImages.josJedanRedKucaImage = await createImageAsync(josJedanRedKucaSprite);
  stateImages.kucicaImage = await createImageAsync(kucicaSprite);
  stateImages.kucicaSaOgradomImage = await createImageAsync(kucicaSaOgradomSprite);

  stateImages.kuca2Image = await createImageAsync(kuca2Sprite);
  stateImages.kuca3Image = await createImageAsync(kuca3Sprite);
  stateImages.djedoviImage = await createImageAsync(djedoviSprite);
  stateImages.lubeniceImage = await createImageAsync(lubeniceSprite);
  stateImages.crkvaImage = await createImageAsync(crkvaSprite);
  stateImages.crkvaKatImage = await createImageAsync(crkvaKatSprite);
  stateImages.skolaImage = await createImageAsync(skolaSprite);
  stateImages.traktorImage = await createImageAsync(traktorSprite);
  stateImages.zeleniAutoImage = await createImageAsync(zeleniAutoSprite);
  stateImages.fordKaravanImage = await createImageAsync(fordKaravanSprite);
  stateImages.traktorSaKrovImage = await createImageAsync(traktorSaKrovSprite);
  stateImages.traktorImtImage = await createImageAsync(traktorImtSprite);
  stateImages.kuruzi1Image = await createImageAsync(kuruziSprite);
  stateImages.zvoneImage = await createImageAsync(zvoneSprite);
  stateImages.vucicImage = await createImageAsync(vucicSprite);
  stateImages.bingulaImage = await createImageAsync(bingulaSprite);
  stateImages.erdevikDivosImage = await createImageAsync(erdevikDivosSprite);
  stateImages.natasaImage = await createImageAsync(natasaSprite);
  stateImages.kutijaImage = await createImageAsync(kutijaSprite);
  stateImages.decurlijaImage = await createImageAsync(decurlijaSprite);
  stateImages.bunarImage = await createImageAsync(bunarSprite);
  stateImages.kontejnerUskiImage = await createImageAsync(kontejnerUskiSprite);
  stateImages.kontejnerSirokiImage = await createImageAsync(kontejnerSirokiSprite);
}