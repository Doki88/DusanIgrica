import { Kum } from "../Model/Kum";
import { Kuma } from "../Model/Kuma";

export function createKumovi() {
  return [
  new Kum({
          position: {
            //x: 9000 + 9000 + 300,
             x: 500,
            y: 385,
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
         new Kuma({
          position: {
            //x: 9000 + 9000 + 450,
            x:600,
            y: 390,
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

export function createKum() {
  return { 
   
        data:new Kum({
        position: {
          //x: 9000 + 9000 + 300 -7400,
          x: 9000 + 9000 + 300,
          //x: 2333,
          y: 385,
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

export function createKuma() {
  return { 
   
        data:new Kuma({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 9000 + 9000 + 450,
          //x:2433,
          y: 385,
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
