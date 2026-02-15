import { canvas } from "../../canvas";
import { Platform } from "../../Platform";
 
export function createPlatforms(policePlatformImage, burePlatformImage, platformDistance) {

    return [
     
          new Platform({
            x: 30,
            y: 400,
            image: policePlatformImage,
            block: false,
            text: platformDistance,
          }),
        
          // new Platform({
          //   x: 30,
          //   y: 200,
          //   image: policePlatformImage,
          //   block: true,
          //   text: platformDistance,
          // }),
        
          new Platform({
            x: 555,
            y: 250,
            image: policePlatformImage,
            block: false,
            text: platformDistance,
          }),

            new Platform({
            x: 870,
            y: 420,
            image: burePlatformImage,
            block: true,
            text: platformDistance,
          })
        

      
      
  ]
}
