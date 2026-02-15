import { FireFlower } from "../../FireFlower";
import { SunkaDruga, SunkaPrva, VinoDrugo, VinoPrvo } from "../../Model/Sunke";

 
export function createKobasice() {
  return [

    new FireFlower({
         position: {
           x: 200,
           y: 100,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
       new VinoPrvo({
         position: {
           x: 250,
           y: 100,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
          new VinoPrvo({
         position: {
           x: 250,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
        new VinoPrvo({
         position: {
           x: 230,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
          new VinoDrugo({
         position: {
           x: 210,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
      new VinoDrugo({
         position: {
           x: 190,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
      new SunkaPrva({
         position: {
           x: 120,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
      new SunkaDruga({
         position: {
           x: 30,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),

      new SunkaDruga({
         position: {
           x: 680,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
       new FireFlower({
         position: {
           x: 700,
           y: 30,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),

        new SunkaPrva({
         position: {
           x: 800,
           y: 400,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
        new SunkaDruga({
         position: {
           x: 600,
           y: 380,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
       new VinoPrvo({
         position: {
           x: 600,
           y: 30,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),

       new VinoDrugo({
         position: {
           x: 640,
           y: 30,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),

        new SunkaDruga({
         position: {
           x: 100,
           y: 100,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),

        new SunkaPrva({
         position: {
           x: 680,
           y: 30,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
         new FireFlower({
         position: {
           x: 770,
           y: 30,
         },
         velocity: {
           x: 0,
           y: 0,
         },
       }),
      
  ]
}
