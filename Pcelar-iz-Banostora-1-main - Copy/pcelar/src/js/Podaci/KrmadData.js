import { Dog } from "../Dog";
import { Goomba } from "../Goomba";
import { Hedgehog } from "../Hedgehog";
import { DebeloKrme } from "../Model/DebeloKrme";
import { MalaSvinja1 } from "../Model/MalaSvinja1";
import { MaloDebeloPrasence } from "../Model/MaloDebeloPrasence";
import { SvinjaPrva } from "../Model/SvinjaPrva";

 

export function createKrmad() {
  return [
  new MalaSvinja1({
        position: {
          x: 908 + 9000,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new DebeloKrme({
        position: {
          x: 2108 + 9000,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400 ,
          traveled: 0,
        },
      }),
      new SvinjaPrva({
        position: {
          x: 3249 + 9000,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new DebeloKrme({
        position: {
          x: 4249 + 9000,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new SvinjaPrva({
        position: {
          x:
            5249 + 9000,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new SvinjaPrva({
        position: {
          x:
            6249 + 9000,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new Goomba({
        position: {
          x: 9135 + 9000,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new Goomba({
        position: {
          x: 11968 + 9000,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new MaloDebeloPrasence({
        position: {
          x: 14633,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),
      new MaloDebeloPrasence({
        position: {
          x: 15122,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 400,
          traveled: 0,
        },
      }),

             new Goomba({
        position: {
          x: 11968 + 11300,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new Goomba({
        position: {
          x: 11968 + 10000,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new DebeloKrme({
        position: {
          x: 11968 + 10300,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new MaloDebeloPrasence({
        position: {
          x: 11968 + 11500,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      
     new Goomba({
        position: {
          x: 11968 + 11000,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new DebeloKrme({
        position: {
          x: 11968 + 11400,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new SvinjaPrva({
        position: {
          x: 11968 + 11700,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new MalaSvinja1({
        position: {
          x: 11968 + 12111,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new MalaSvinja1({
        position: {
          x: 11968 + 12900,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

        new DebeloKrme({
        position: {
          x: 11968 + 13200,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0,
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
        new MaloDebeloPrasence({
        position: {
          x: 11968 + 13600,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

        new Goomba({
        position: {
          x: 11968 + 14100,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new DebeloKrme({
        position: {
          x: 11968 + 14400,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

        new SvinjaPrva({
        position: {
          x: 11968 + 15000,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new SvinjaPrva({
        position: {
          x: 11968 + 15400,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new SvinjaPrva({
        position: {
          x: 11968 + 15800,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new SvinjaPrva({
        position: {
          x: 11968 + 11640,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new DebeloKrme({
        position: {
          x: 11968 + 11700,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new DebeloKrme({
        position: {
          x: 11968 + 12200,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new MaloDebeloPrasence({
        position: {
          x: 11968 + 12700,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new MalaSvinja1({
        position: {
          x: 11968 + 13200,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new MalaSvinja1({
        position: {
          x: 11968 + 13700,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new MalaSvinja1({
        position: {
          x: 11968 + 14200,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new Goomba({
        position: {
          x: 11968 + 14600,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new DebeloKrme({
        position: {
          x: 11968 + 14900,
          y: 470,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
       new MaloDebeloPrasence({
        position: {
          x: 11968 + 15200,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new SvinjaPrva({
        position: {
          x: 11968 + 15500,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new MalaSvinja1({
        position: {
          x: 11968 + 15800,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new MalaSvinja1({
        position: {
          x: 11968 + 16500,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

     new MalaSvinja1({
        position: {
          x: 11968 + 16800,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new MalaSvinja1({
        position: {
          x: 11968 + 17100,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new SvinjaPrva({
        position: {
          x: 11968 + 17600,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new SvinjaPrva({
        position: {
          x: 11968 + 18100,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new MaloDebeloPrasence({
        position: {
          x: 11968 + 18600,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new MaloDebeloPrasence({
        position: {
          x: 11968 + 19100,
          y: 488,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

       new SvinjaPrva({
        position: {
          x: 11968 + 19600,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new SvinjaPrva({
        position: {
          x: 11968 + 20100,
          y: 475,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new Goomba({
        position: {
          x: 11968 + 20600,
          y: 430,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new MalaSvinja1({
        position: {
          x: 11968 + 21100,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),

      new MalaSvinja1({
        position: {
          x: 11968 + 21600,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      new MalaSvinja1({
        position: {
          x: 11968 + 22100,
          y: 505,
        },
        velocity: {
          x: -0.3,
          y: 0, 
        },
        distance: {
          limit: 100,
          traveled: 0,
        },
      }),
      
  ];
}
