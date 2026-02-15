import { Milorad } from "../Model/Milorad";
import { Zvone } from "../Model/Zvone";

export function createMilorad() {
  // return [
  // new Milorad({
  //         position: {
  //           x: 10100,
  //           y: 340,
  //         },
  //         velocity: {
  //           x: -0.3,
  //           y: 0,
  //         },
  //         distance: {
  //           limit: 30000,
  //           traveled: 0,
  //         },
  //       }),
       
  // ];

    return { 
     
          data:new Milorad({
           position: {
            x: 9500,
             //x: 444,
            y: 340,
          },
          velocity: {
            x: -0.3,
            y: 0,
          },
          distance: {
            limit: 30000,
            traveled: 0,
          },
        }),
      }
}
