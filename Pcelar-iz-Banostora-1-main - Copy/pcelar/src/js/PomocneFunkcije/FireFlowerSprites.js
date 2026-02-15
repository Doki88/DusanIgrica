export function FireFlowerSprites() {
    // fireflower sprites
      if (!state.player.powerUps.fireFlower) return;
    
      if (
        state.keys.right.pressed &&
        state.lastKey === "right" &&
        state.player.currentSprite !== state.player.sprites.run.fireFlower.right
      ) {
        state.player.currentSprite = state.player.sprites.run.fireFlower.right;
      } else if (
        state.keys.left.pressed &&
        state.lastKey === "left" &&
        state.player.currentSprite !== state.player.sprites.run.fireFlower.left
      ) {
        state.player.currentSprite = state.player.sprites.run.fireFlower.left;
      } else if (
        !state.keys.left.pressed &&
        state.lastKey === "left" &&
        state.player.currentSprite !== state.player.sprites.stand.fireFlower.left
      ) {
        state.player.currentSprite = state.player.sprites.stand.fireFlower.left;
      } else if (
        !state.keys.right.pressed &&
        state.lastKey === "right" &&
        state.player.currentSprite !== state.player.sprites.stand.fireFlower.right
      ) {
        state.player.currentSprite = state.player.sprites.stand.fireFlower.right;
      }
}