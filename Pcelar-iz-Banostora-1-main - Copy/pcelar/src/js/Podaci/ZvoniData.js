import { Zvone } from "../Model/Zvone";

export function createZvoni() {
  return [
  new Zvone({
          position: {
            x: 181 + 37350 + 150,
            y: 410,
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
