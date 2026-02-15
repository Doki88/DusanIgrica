import { KatolickiPop } from "../Model/KatolickiPop";
import { Pop } from "../Model/Pop";

export function createPopovi() {
  return [
  new Pop({
          position: {
            //x: 9000 + 9000 + 400 -7400,
             x: 9000 + 9000 + 400,
            y: 393,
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
   new KatolickiPop({
          position: {
            x: 27000 + 400,
            y: 420,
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
