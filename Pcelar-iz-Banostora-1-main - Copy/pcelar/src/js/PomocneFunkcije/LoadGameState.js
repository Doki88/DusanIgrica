import { imagesMap } from "../canvas";
import { GenericObject } from "../GenericObject";
 
export function loadGameState(savedState) {
  const { player, platforms, pozadine, goombas, scrollOffset } = savedState;

  const loadedPlatforms = platforms.map(p => new GenericObject({
    x: p.x,
    y: p.y,
    image: imagesMap[p.imageKey], // get actual image from your map
    imageKey: p.imageKey,
    block: p.block,
    kuca: p.kuca,
  }));

  const loadedPozadine = pozadine.map(p => new GenericObject({
    x: p.x,
    y: p.y,
    image: imagesMap[p.imageKey],
    imageKey: p.imageKey,
    block: p.block,
    kuca: p.kuca,
  }));

  // Similarly reconstruct goombas, players, etc. as needed...

  return {
    player,
    platforms: loadedPlatforms,
    pozadine: loadedPozadine,
    goombas,
    scrollOffset,
  };
}
