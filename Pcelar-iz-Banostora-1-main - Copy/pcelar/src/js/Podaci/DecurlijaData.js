import { Decurlija } from "../Model/Decurlija";
import { Helena } from "../Model/Decurlija/Helena";
import { MicaYGaga } from "../Model/Decurlija/MicaYGaga";
import { Milica } from "../Model/Decurlija/Milica";
import { Ognjen } from "../Model/Decurlija/Ognjen";

export function createDecurlija() {
  return { 
   
        data:new Decurlija({
        position: {
          x :181 + 37350 + 14050 + 8000,
          x: 37000 + 7800,
          y: 100,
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

export function createHelena() {
  return { 
   
        data:new Helena({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 1200,
          //x:2433,
          y: 430,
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

export function createMilica() {
  return { 
   
        data:new Milica({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 1300,
          //x:2433,
          y: 430,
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

export function createOgnjen() {
  return { 
   
        data:new Ognjen({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 1400,
          //x:2433,
          y: 410,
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

export function createMicaYGaga() {
  return { 
   
        data:new MicaYGaga({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 1500,
          //x:2433,
          y: 430,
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


