
import { Vepar } from "../Model/Vepar";
import { VeparKojiStoji } from "../Model/VeparKojiStoji";

export function createVepar() {
  return { 
   
        data:new Vepar({
          
        position: {
          x: 633,
          //x:181 + 37350 + 3500,
          y: 415,
        },
        velocity: {
          x: -11,
          y: -11, 
        },
       
        distance: {
          limit: 500,
          traveled: 0,
        },
       
      }),
    }
}

export function createVeparKojiStoji() {
  return { 
   
        vepar:new VeparKojiStoji({
          
        position: {
          //x: 333,
          x:37000 + 7900,
          y: 415,
        },
        velocity: {
          x: -11,
          y: -11, 
        },
       
        distance: {
          limit: 500,
          traveled: 0,
        },
       
      }),
    }
}

