import { stateImages } from "../CreateImages";
import { Kosnica } from "../Kosnica";

 
export function createKosnice({ canvas, lgPlatformImage,kos2Image, kos4Image, kos5Image   }) {
//   return [
//  new Kosnica({
  
//       x: 500,

//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos2Image.height,
//       image: stateImages.kos2Image,
//     }),
//     new Kosnica({
//       x: 800,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos2Image.height,
//       image: stateImages.kos2Image,
//     }),
//     // new Kosnica({
//     //   x: 2200,
//     //   y: canvas.height - lgPlatformImage.height - kos5Image.height,
//     //   image: kos5Image,
//     // }),
//     new Kosnica({
//       x: 3100,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos5Image.height,
//       image: stateImages.kos5Image,
//     }),
//     new Kosnica({
//       x: 3200,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos5Image.height,
//       image: stateImages.kos5Image,
//     }),
//     new Kosnica({
//       x: 3800,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos5Image.height,
//       image: stateImages.kos5Image,
//     }),
//     new Kosnica({
//       x: 3900,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos5Image.height,
//       image: stateImages.kos5Image,
//     }),
//     new Kosnica({
//       x: 4000,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos5Image.height,
//       image: stateImages.kos5Image,
//     }),
//     new Kosnica({
//       x: 5300,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 5600,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 5500,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 5900,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     ,
//     new Kosnica({
//       x: 6100,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 7000,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 7100,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//     new Kosnica({
//       x: 7200,
//       y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kos4Image.height,
//       image: stateImages.kos4Image,
//     }),
//   ]

  return [
 new Kosnica({
  
      x: 500,

      y: canvas.height - lgPlatformImage.height - kos2Image.height,
      image: kos2Image,
    }),
    new Kosnica({
      x: 800,
      y: canvas.height - lgPlatformImage.height - kos2Image.height,
      image: kos2Image,
    }),
    
    new Kosnica({
      x: 3100,
      y: canvas.height - lgPlatformImage.height - kos5Image.height,
      image: kos5Image,
    }),
    new Kosnica({
      x: 3200,
      y: canvas.height - lgPlatformImage.height - kos5Image.height,
      image: kos5Image,
    }),
    new Kosnica({
      x: 3800,
      y: canvas.height - lgPlatformImage.height - kos5Image.height,
      image: kos5Image,
    }),
    new Kosnica({
      x: 3900,
      y: canvas.height - lgPlatformImage.height - kos5Image.height,
      image: kos5Image,
    }),
    new Kosnica({
      x: 4000,
      y: canvas.height - lgPlatformImage.height - kos5Image.height,
      image: kos5Image,
    }),
    new Kosnica({
      x: 5300,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 5600,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 5500,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 5900,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    ,
    new Kosnica({
      x: 6100,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 7000,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 7100,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
    new Kosnica({
      x: 7200,
      y: canvas.height - lgPlatformImage.height - kos4Image.height,
      image: kos4Image,
    }),
  ]
}
