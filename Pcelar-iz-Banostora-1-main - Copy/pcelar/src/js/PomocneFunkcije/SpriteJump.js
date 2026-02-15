import { state } from "../Podaci/State";

export function SpriteJump() {
    // sprite jump
      if (state.player.velocity.y !== 0) return;
    
      if (
        state.keys.right.pressed &&
        state.lastKey === "right" &&
        state.player.currentSprite !== state.player.sprites.run.right
      ) {
        state.player.currentSprite = state.player.sprites.run.right;
      } else if (
        state.keys.left.pressed &&
        state.lastKey === "left" &&
        state.player.currentSprite !== state.player.sprites.run.left
      ) {
        state.player.currentSprite = state.player.sprites.run.left;
      } else if (
        !state.keys.left.pressed &&
        state.lastKey === "left" &&
        state.player.currentSprite !== state.player.sprites.stand.left
      ) {
        state.player.currentSprite = state.player.sprites.stand.left;
      } else if (
        !state.keys.right.pressed &&
        state.lastKey === "right" &&
        state.player.currentSprite !== state.player.sprites.stand.right
      ) {
        state.player.currentSprite = state.player.sprites.stand.right;
      }
}

 