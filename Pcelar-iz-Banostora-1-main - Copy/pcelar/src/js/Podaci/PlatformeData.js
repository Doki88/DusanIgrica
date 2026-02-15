import { canvas } from "../canvas";
import { stateImages } from "../CreateImages";
import { Platform } from "../Platform";

 
export function createPlatforms(kutijaImage, traktorImtImage, traktorSaKrovImage, zeleniAutoImage,
   bunarImage, lgPlatformImage,tPlatformImage, kontejnerUskiImage,kontejnerSirokiImage, xtPlatformImage,
   
 ) {

  
  
  // return [
  //    new Platform({
  //       x: 16808,
  //       y: 455,
  //       image: stateImages.kutijaImage,
  //       block: true,
  //     }),
  //    new Platform({
  //       x: 10838,
  //       y: 325,
  //       image: stateImages.traktorSaKrovImage,
  //       block: false,
  //     }),
  //     new Platform({
  //       x: 14332,
  //       y: 405,
  //       image: stateImages.zeleniAutoImage,
  //       block: false,
  //     }),
  //       new Platform({
  //       x: 17733,
  //       y: 433,
  //       image: stateImages.bunarImage,
  //       block: true,
  //     }),
    
  //     new Platform({
  //       x: 1991 + stateImages.lgPlatformImage.width - stateImages.tPlatformImage.width + 9000,
  //       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tPlatformImage.height,
  //       image: stateImages.tPlatformImage,
  //       block: true,
  //     }),

  //     new Platform({
  //       x: 10068 + 300 + 2 * stateImages.lgPlatformImage.height - 2 + 1800 + 9000 + 400,
  //       y: canvas.height - stateImages.tPlatformImage.height,
  //       image: stateImages.tPlatformImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),
  //     new Platform({
  //       x: 10168 + 500 + 2 * stateImages.lgPlatformImage.height - 2 + 1800 + 9000 + 400,
  //       y: canvas.height - stateImages.tPlatformImage.height - 100,
  //       image: stateImages.tPlatformImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),
  //     new Platform({
  //       x: 9968 + 300 + 2 * stateImages.lgPlatformImage.width - 2 + 1800 + 9000,
  //       y: canvas.height - stateImages.lgPlatformImage.height,
  //       image: stateImages.lgPlatformImage,
  //       block: true,
  //     }),
  //     new Platform({
  //       x: 9968 + 300 + 2 * stateImages.lgPlatformImage.width - 2 + 1800 + 9000,
  //       y: canvas.height - stateImages.lgPlatformImage.height,
  //       image: stateImages.lgPlatformImage,
  //       block: true,
  //     }),

      


  //       new Platform({
  //       x: 222 +  33700,
  //       y: canvas.height - stateImages.tPlatformImage.height,
  //       image: stateImages.tPlatformImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),
  //      new Platform({
  //       x: 352  + 33700,
  //       y: canvas.height - stateImages.tPlatformImage.height,
  //       image: stateImages.tPlatformImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),

  //      new Platform({
  //       x: 15911,
  //       // y: canvas.height - kontejnerUskiImage.height,
  //               y: canvas.height -211,

  //       image: stateImages.kontejnerUskiImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),
  //       new Platform({
  //        x: 20100,
  //        //x:333,
  //               y: canvas.height -212,

  //       image: stateImages.kontejnerSirokiImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),
  //      new Platform({
  //        x: 181 + 37350 + 3000,
  //        //x:333,
          
  //         y:255,

  //       image: stateImages.traktorImtImage,
  //       block: true,
  //       text: 6968 + 300,
  //     }),


  //     new Platform({
  //        x: 181 + 37350 + 7250,
         
  //        //x:433,
          
  //         y:285,

  //       image: stateImages.xtPlatformImage,
  //       block: false,
  //       text: 6968 + 300,
  //     }),

      
      
  // ]

    return [
     new Platform({
        x: 16808,
        y: 455,
        image: kutijaImage,
        block: true,
      }),
     new Platform({
        x: 10838,
        y: 325,
        image: traktorSaKrovImage,
        block: false,
      }),
      new Platform({
        x: 14332,
        y: 405,
        image: zeleniAutoImage,
        block: false,
      }),
        new Platform({
        x: 17733,
        y: 433,
        image: bunarImage,
        block: true,
      }),
    
      new Platform({
        x: 1991 + lgPlatformImage.width - tPlatformImage.width + 9000,
        y: canvas.height - lgPlatformImage.height - tPlatformImage.height,
        image: tPlatformImage,
        block: true,
      }),

      new Platform({
        x: 10068 + 300 + 2 * lgPlatformImage.height - 2 + 1800 + 9000 + 400,
        y: canvas.height - tPlatformImage.height,
        image: tPlatformImage,
        block: true,
        text: 6968 + 300,
      }),
      new Platform({
        x: 10168 + 500 + 2 * lgPlatformImage.height - 2 + 1800 + 9000 + 400,
        y: canvas.height - tPlatformImage.height - 100,
        image: tPlatformImage,
        block: true,
        text: 6968 + 300,
      }),
      new Platform({
        x: 9968 + 300 + 2 * lgPlatformImage.width - 2 + 1800 + 9000,
        y: canvas.height - lgPlatformImage.height,
        image: lgPlatformImage,
        block: true,
      }),
      new Platform({
        x: 9968 + 300 + 2 * lgPlatformImage.width - 2 + 1800 + 9000,
        y: canvas.height - lgPlatformImage.height,
        image: lgPlatformImage,
        block: true,
      }),

      


        new Platform({
        x: 222 +  33700,
        y: canvas.height - tPlatformImage.height,
        image: tPlatformImage,
        block: true,
        text: 6968 + 300,
      }),
       new Platform({
        x: 352  + 33700,
        y: canvas.height - tPlatformImage.height,
        image: tPlatformImage,
        block: true,
        text: 6968 + 300,
      }),

       new Platform({
        x: 15911,
        // y: canvas.height - kontejnerUskiImage.height,
                y: canvas.height -211,

        image: kontejnerUskiImage,
        block: true,
        text: 6968 + 300,
      }),
        new Platform({
         x: 20100,
         //x:333,
                y: canvas.height -212,

        image: kontejnerSirokiImage,
        block: true,
        text: 6968 + 300,
      }),
       new Platform({
         x: 181 + 37350 + 3000,
         //x:333,
          
          y:255,

        image: traktorImtImage,
        block: true,
        text: 6968 + 300,
      }),


      new Platform({
         x: 181 + 37350 + 7250,
         
         //x:433,
          
          y:285,

        image: xtPlatformImage,
        block: false,
        text: 6968 + 300,
      }),

      
      
  ]
}
