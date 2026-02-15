import { Dog } from "../Dog";
import { Hedgehog } from "../Hedgehog";
import { Pop } from "../Model/Pop";

 

export function createHedngehoges() {
  return [
   new Dog({
         position: {
           x: 700 + 9000,
           y: 100,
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
       new Hedgehog({
         position: {
           x: 1500 + 9000,
           y: 100,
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
        new Hedgehog({
         position: {
           x: 3200 + 9000,
           y: 100,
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
        new Hedgehog({
         position: {
           x: 4200 + 9000,
           y: 100,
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
       new Dog({
         position: {
           x: 2500 + 9000,
           y: 100,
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
       
        new Dog({
         position: {
           x: 3000 + 9000,
           y: 100,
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
        new Dog({
         position: {
           x: 3500 + 9000,
           y: 100,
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
