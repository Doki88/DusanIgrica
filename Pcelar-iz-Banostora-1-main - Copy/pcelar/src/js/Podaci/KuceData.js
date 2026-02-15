import { stateImages } from "../CreateImages";
import { GenericObject } from "../GenericObject";

 

export function createKuce({ canvas, lgPlatformImage, kuca1Image, redKucaImage, kucicaImage,
  kucicaSaOgradomImage, crkvaImage, kuca3Image, kuca2Image, djedoviImage, lubeniceImage,
  skolaImage, crkvaKatImage, redNovihIStarihKucaImage, redKucaMesovitoImage, josJedanRedKucaImage      
 }) {
  // return [

    
  //   new GenericObject({
  //     x: 1000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca1Image.height,
  //     image: stateImages.kuca1Image, imageKey: 'kuca1Image'
  //   }),
  //   new GenericObject({
  //     x: 3000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.redKucaImage.height,
  //     image: stateImages.redKucaImage, imageKey: 'redKucaImage'
  //   }),
  //   new GenericObject({
  //     x: 6000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kucicaImage.height,
  //     image: stateImages.kucicaImage, imageKey: 'kucicaImage'
  //   }),
  //   new GenericObject({
  //     x: 8000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kucicaSaOgradomImage.height,
  //     image: stateImages.kucicaSaOgradomImage, imageKey: 'kucicaSaOgradomImage'
  //   }),
  //   new GenericObject({
  //     x: 9000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.crkvaImage.height,
  //     IsOrtodoxChurch: true,
  //     image: stateImages.crkvaImage, imageKey: 'crkvaImage'
  //   }),
  //    new GenericObject({
  //     x: 10000 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca1Image.height,
  //     image: stateImages.kuca1Image, imageKey: 'kuca1Image'
  //   }),

  //    new GenericObject({
  //     x: 11000 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca1Image.height,
  //     image: stateImages.kuca1Image, imageKey: 'kuca1Image'
  //   }),
  //   new GenericObject({
  //     x: 11000 + stateImages.kuca1Image.width + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca3Image.height,
  //     image: stateImages.kuca3Image, imageKey: 'kuca3Image'
  //   }),
  //   new GenericObject({
  //     x: 13000 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca1Image.height,
  //     image: stateImages.kuca1Image,  imageKey: 'kuca1Image'
  //   }),
  //   new GenericObject({
  //     x: 13000 + stateImages.kuca1Image.width + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca2Image.height,
  //     image: stateImages.kuca2Image,  imageKey: 'kuca2Image'
  //   }),

  //   new GenericObject({
  //     x: 13000 + stateImages.kuca1Image.width + stateImages.kuca2Image.width + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.kuca3Image.height,
  //     image: stateImages.kuca3Image, imageKey: 'kuca3Image'
  //   }),
  //   new GenericObject({
  //     x: 13000 + stateImages.kuca1Image.width - 200 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.djedoviImage.height,
  //     image: stateImages.djedoviImage,  imageKey: 'djedoviImage'
  //   }),
  //   new GenericObject({
  //     x: 13000 + stateImages.kuca1Image.width + 100 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.lubeniceImage.height,
  //     image: stateImages.lubeniceImage,  imageKey: 'lubeniceImage'
  //   }),
  //     new GenericObject({
  //     x: 14600 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.skolaImage.height,
  //     image: stateImages.skolaImage, imageKey: 'skolaImage'
  //   }),
  //    new GenericObject({
  //     x: 15500 + 9000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.redKucaImage.height,
  //     image: stateImages.redKucaImage, imageKey: 'redKucaImage'
  //   }),

  //    new GenericObject({
  //     x: 27000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.crkvaKatImage.height,
  //     image: stateImages.crkvaKatImage,  imageKey: 'crkvaKatImage'
  //   }),
  //    new GenericObject({
  //     x: 28000 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.redNovihIStarihKucaImage.height,
  //     image: stateImages.redNovihIStarihKucaImage,  imageKey: 'redNovihIStarihKucaImage'
  //   }),
  //    new GenericObject({
  //     x: 29400 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.redNovihIStarihKucaImage.height,
  //     image: stateImages.redNovihIStarihKucaImage,  imageKey: 'redKucaMesovitoImage'
  //   }),
  //   new GenericObject({
  //     x:30700 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.redKucaMesovitoImage.height,
  //     image: stateImages.redKucaMesovitoImage,  imageKey: 'redKucaMesovitoImage'
  //   }),
  //   new GenericObject({
  //     x:32300 +400,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.josJedanRedKucaImage.height,
  //     image: stateImages.josJedanRedKucaImage,  imageKey: 'josJedanRedKucaImage'
  //   }),

    
  // ];
  return [

    
    new GenericObject({
      x: 1000 + 9000,
      y: canvas.height - lgPlatformImage.height - kuca1Image.height,
      image: kuca1Image, imageKey: 'kuca1Image'
    }),
    new GenericObject({
      x: 3000 + 9000,
      y: canvas.height - lgPlatformImage.height - redKucaImage.height,
      image: redKucaImage, imageKey: 'redKucaImage'
    }),
    new GenericObject({
      x: 6000 + 9000,
      y: canvas.height - lgPlatformImage.height - kucicaImage.height,
      image: kucicaImage, imageKey: 'kucicaImage'
    }),
    new GenericObject({
      x: 8000 + 9000,
      y: canvas.height - lgPlatformImage.height - kucicaSaOgradomImage.height,
      image: kucicaSaOgradomImage, imageKey: 'kucicaSaOgradomImage'
    }),
    new GenericObject({
      x: 9000 + 9000,
      y: canvas.height - lgPlatformImage.height - crkvaImage.height,
      IsOrtodoxChurch: true,
      image: crkvaImage, imageKey: 'crkvaImage'
    }),
     new GenericObject({
      x: 10000 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca1Image.height,
      image: kuca1Image, imageKey: 'kuca1Image'
    }),

     new GenericObject({
      x: 11000 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca1Image.height,
      image: kuca1Image, imageKey: 'kuca1Image'
    }),
    new GenericObject({
      x: 11000 + kuca1Image.width + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca3Image.height,
      image: kuca3Image, imageKey: 'kuca3Image'
    }),
    new GenericObject({
      x: 13000 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca1Image.height,
      image: kuca1Image,  imageKey: 'kuca1Image'
    }),
    new GenericObject({
      x: 13000 + kuca1Image.width + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca2Image.height,
      image: kuca2Image,  imageKey: 'kuca2Image'
    }),

    new GenericObject({
      x: 13000 + kuca1Image.width + kuca2Image.width + 9000 +400,
      y: canvas.height - lgPlatformImage.height - kuca3Image.height,
      image: kuca3Image, imageKey: 'kuca3Image'
    }),
    new GenericObject({
      x: 13000 + kuca1Image.width - 200 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - djedoviImage.height,
      image: djedoviImage,  imageKey: 'djedoviImage'
    }),
    new GenericObject({
      x: 13000 + kuca1Image.width + 100 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - lubeniceImage.height,
      image: lubeniceImage,  imageKey: 'lubeniceImage'
    }),
      new GenericObject({
      x: 14600 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - skolaImage.height,
      image: skolaImage, imageKey: 'skolaImage'
    }),
     new GenericObject({
      x: 15500 + 9000 +400,
      y: canvas.height - lgPlatformImage.height - redKucaImage.height,
      image: redKucaImage, imageKey: 'redKucaImage'
    }),

     new GenericObject({
      x: 27000 +400,
      y: canvas.height - lgPlatformImage.height - crkvaKatImage.height,
      image: crkvaKatImage,  imageKey: 'crkvaKatImage'
    }),
     new GenericObject({
      x: 28000 +400,
      y: canvas.height - lgPlatformImage.height - redNovihIStarihKucaImage.height,
      image: redNovihIStarihKucaImage,  imageKey: 'redNovihIStarihKucaImage'
    }),
     new GenericObject({
      x: 29400 +400,
      y: canvas.height - lgPlatformImage.height - redNovihIStarihKucaImage.height,
      image: redNovihIStarihKucaImage,  imageKey: 'redKucaMesovitoImage'
    }),
    new GenericObject({
      x:30700 +400,
      y: canvas.height - lgPlatformImage.height - redKucaMesovitoImage.height,
      image: redKucaMesovitoImage,  imageKey: 'redKucaMesovitoImage'
    }),
    new GenericObject({
      x:32300 +400,
      y: canvas.height - lgPlatformImage.height - josJedanRedKucaImage.height,
      image: josJedanRedKucaImage,  imageKey: 'josJedanRedKucaImage'
    }),

    
  ];
}
