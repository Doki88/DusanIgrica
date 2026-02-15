import { stateImages } from "../CreateImages"
import { GenericObject } from "../GenericObject"

 
export function createTrees({ canvas, lgPlatformImage, tree1Image, tree2Image,
   tree3Image, tree4Image, tree5Image, tree6Image, tree7Image, tree8Image, motocultImage  
 }) {
  
  // return [
  //   new GenericObject({
  //     x: 500 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree1Image.height,
  //     image: stateImages.tree1Image, imageKey: 'tree1Image'
  //   }),
  //   new GenericObject({
  //     x: 1200 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree2Image.height,
  //     image: stateImages.tree2Image, imageKey: 'tree2Image'
  //   }),
  //   new GenericObject({
  //     x: 2200 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree3Image.height,
  //     image: stateImages.tree3Image, imageKey: 'tree3Image'
  //   }),
  //   new GenericObject({
  //     x: 2800 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //   new GenericObject({
  //     x: 3500 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //   new GenericObject({
  //     x: 3800 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //   new GenericObject({
  //     x: 5000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree6Image.height,
  //     image: stateImages.tree6Image, imageKey: 'tree6Image'
  //   }),
  //   new GenericObject({
  //     x: 5300 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree4Image.height,
  //     image: stateImages.tree4Image, imageKey: 'tree4Image'
  //   }),
  //   new GenericObject({
  //     x: 5600 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree7Image.height,
  //     image: stateImages.tree7Image, imageKey: 'tree7Image'
  //   }),
  //   new GenericObject({
  //     x: 6000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree8Image.height,
  //     image: stateImages.tree8Image, imageKey: 'tree8Image'
  //   }),
  //   new GenericObject({
  //     x: 6600 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree4Image.height,
  //     image: stateImages.tree4Image, imageKey: 'tree4Image'
  //   }),
  //   new GenericObject({
  //     x: 7000 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree7Image.height,
  //     image: stateImages.tree7Image, imageKey: 'tree7Image'
  //   }),
  //   new GenericObject({
  //     x: 7400 + 9000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree6Image.height,
  //     image: stateImages.tree6Image, imageKey: 'tree6Image'
  //   }),
  //   new GenericObject({
  //     x: 100,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.motocultImage.height,
  //     image: stateImages.motocultImage, imageKey: 'motocultImage'
  //   }),
  //      new GenericObject({
  //     x: 27700 + 300,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree6Image.height,
  //     image: stateImages.tree6Image, imageKey: 'tree3Image'
  //   }),
  //     new GenericObject({
  //     x: 22700,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //     new GenericObject({
  //     x: 23000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //   new GenericObject({
  //     x: 23700,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree2Image, imageKey: 'tree2Image'
  //   }),
  //     new GenericObject({
  //     x: 24000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree2Image, imageKey: 'tree2Image'
  //   }),

  //    new GenericObject({
  //     x: 24500,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height,
  //     image: stateImages.tree2Image, imageKey: 'tree2Image'
  //   }),
  //     new GenericObject({
  //     x: 24700,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree2Image.height,
  //     image: stateImages.tree2Image, imageKey: 'tree2Image'
  //   }),

  //     new GenericObject({
  //     x: 25000,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree3Image.height - 200,
  //     image: stateImages.tree3Image, imageKey: 'tree3Image'
  //   }),
  //     new GenericObject({
  //     x: 25300,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree3Image.height - 200,
  //     image: stateImages.tree3Image, imageKey: 'tree3Image'
  //   }),

  //   new GenericObject({
  //     x: 225600,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height - 200,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //    new GenericObject({
  //     x: 26300,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height - 200,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //       new GenericObject({
  //     x: 26600,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height - 200,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //    new GenericObject({
  //     x: 26900,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height - 200,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
  //     new GenericObject({
  //     x: 27200,
  //     y: canvas.height - stateImages.lgPlatformImage.height - stateImages.tree5Image.height - 200,
  //     image: stateImages.tree5Image, imageKey: 'tree5Image'
  //   }),
    
  // ]

    return [
    new GenericObject({
      x: 500 + 9000,
      y: canvas.height - lgPlatformImage.height - tree1Image.height,
      image: tree1Image, imageKey: 'tree1Image'
    }),
    new GenericObject({
      x: 1200 + 9000,
      y: canvas.height - lgPlatformImage.height - tree2Image.height,
      image: tree2Image, imageKey: 'tree2Image'
    }),
    new GenericObject({
      x: 2200 + 9000,
      y: canvas.height - lgPlatformImage.height - tree3Image.height,
      image: tree3Image, imageKey: 'tree3Image'
    }),
    new GenericObject({
      x: 2800 + 9000,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree5Image, imageKey: 'tree5Image'
    }),
    new GenericObject({
      x: 3500 + 9000,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree5Image, imageKey: 'tree5Image'
    }),
    new GenericObject({
      x: 3800 + 9000,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree5Image, imageKey: 'tree5Image'
    }),
    new GenericObject({
      x: 5000 + 9000,
      y: canvas.height - lgPlatformImage.height - tree6Image.height,
      image: tree6Image, imageKey: 'tree6Image'
    }),
    new GenericObject({
      x: 5300 + 9000,
      y: canvas.height - lgPlatformImage.height - tree4Image.height,
      image: tree4Image, imageKey: 'tree4Image'
    }),
    new GenericObject({
      x: 5600 + 9000,
      y: canvas.height - lgPlatformImage.height - tree7Image.height,
      image: tree7Image, imageKey: 'tree7Image'
    }),
    new GenericObject({
      x: 6000 + 9000,
      y: canvas.height - lgPlatformImage.height - tree8Image.height,
      image: tree8Image, imageKey: 'tree8Image'
    }),
    new GenericObject({
      x: 6600 + 9000,
      y: canvas.height - lgPlatformImage.height - tree4Image.height,
      image: tree4Image, imageKey: 'tree4Image'
    }),
    new GenericObject({
      x: 7000 + 9000,
      y: canvas.height - lgPlatformImage.height - tree7Image.height,
      image: tree7Image, imageKey: 'tree7Image'
    }),
    new GenericObject({
      x: 7400 + 9000,
      y: canvas.height - lgPlatformImage.height - tree6Image.height,
      image: tree6Image, imageKey: 'tree6Image'
    }),
    new GenericObject({
      x: 100,
      y: canvas.height - lgPlatformImage.height - motocultImage.height,
      image: motocultImage, imageKey: 'motocultImage'
    }),
       new GenericObject({
      x: 27700 + 300,
      y: canvas.height - lgPlatformImage.height - tree6Image.height,
      image: tree6Image, imageKey: 'tree3Image'
    }),
      new GenericObject({
      x: 22700,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree5Image, imageKey: 'tree5Image'
    }),
      new GenericObject({
      x: 23000,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree5Image, imageKey: 'tree5Image'
    }),
    new GenericObject({
      x: 23700,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree2Image, imageKey: 'tree2Image'
    }),
      new GenericObject({
      x: 24000,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree2Image, imageKey: 'tree2Image'
    }),

     new GenericObject({
      x: 24500,
      y: canvas.height - lgPlatformImage.height - tree5Image.height,
      image: tree2Image, imageKey: 'tree2Image'
    }),
      new GenericObject({
      x: 24700,
      y: canvas.height - lgPlatformImage.height - tree2Image.height,
      image: tree2Image, imageKey: 'tree2Image'
    }),

      new GenericObject({
      x: 25000,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 200,
      image: tree3Image, imageKey: 'tree3Image'
    }),
      new GenericObject({
      x: 25300,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 200,
      image: tree3Image, imageKey: 'tree3Image'
    }),

    new GenericObject({
      x: 225600,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 200,
      image: tree5Image, imageKey: 'tree5Image'
    }),
     new GenericObject({
      x: 26300,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 200,
      image: tree5Image, imageKey: 'tree5Image'
    }),
        new GenericObject({
      x: 26600,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 200,
      image: tree5Image, imageKey: 'tree5Image'
    }),
     new GenericObject({
      x: 26900,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 200,
      image: tree5Image, imageKey: 'tree5Image'
    }),
      new GenericObject({
      x: 27200,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 200,
      image: tree5Image, imageKey: 'tree5Image'
    }),

     new GenericObject({
      x: 27600,
      y: canvas.height - lgPlatformImage.height - tree5Image.height - 144,
      image: tree5Image, imageKey: 'tree5Image'
    }),

     new GenericObject({
      x: 28400,
      y: canvas.height - lgPlatformImage.height - tree2Image.height - 200,
      image: tree2Image, imageKey: 'tree2Image'
    }),

      
    new GenericObject({
      x: 28700,
      y: canvas.height - lgPlatformImage.height - tree2Image.height - 100,
      image: tree2Image, imageKey: 'tree2Image'
    }),
    new GenericObject({
      x: 29000,
      y: canvas.height - lgPlatformImage.height - tree2Image.height - 100,
      image: tree2Image, imageKey: 'tree2Image'
    }),
     new GenericObject({
      x: 29300,
      y: canvas.height - lgPlatformImage.height - tree2Image.height - 100,
      image: tree2Image, imageKey: 'tree2Image'
    }),

     new GenericObject({
      x: 30000,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 100,
      image: tree3Image, imageKey: 'tree3Image'
    }),
    new GenericObject({
      x: 30300,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 100,
      image: tree3Image, imageKey: 'tree3Image'
    }),
    new GenericObject({
      x: 30600,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 100,
      image: tree3Image, imageKey: 'tree3Image'
    }),
     new GenericObject({
      x: 31000,
      y: canvas.height - lgPlatformImage.height - tree3Image.height - 100,
      image: tree3Image, imageKey: 'tree3Image'
    }),

     new GenericObject({
      x: 31350,
      y: canvas.height - lgPlatformImage.height - tree1Image.height - 100,
      image: tree1Image, imageKey: 'tree1Image'
    }),
    new GenericObject({
      x: 31700,
      y: canvas.height - lgPlatformImage.height - tree1Image.height - 100,
      image: tree1Image, imageKey: 'tree1Image'
    }),
    new GenericObject({
      x: 32000,
      y: canvas.height - lgPlatformImage.height - tree1Image.height - 100,
      image: tree1Image, imageKey: 'tree1Image'
    }),
    
  ]
}
