import { state } from "../Podaci/State";
import { hitBottomOfPlatform, hitSideOfPlatform, isOnTopOfPlatform, isOnTopOfPlatformCircle } from "../utils";
 
// platform collision detection
export function PlatformCollisionDetection(platforms, fireFlowers) {

      platforms.forEach((platform) => {
        if (
          isOnTopOfPlatform({
            object: state.player,
            platform,
          })
        ) {
          state.player.velocity.y = 0;
        }
    
        if (
          platform.block &&
          hitBottomOfPlatform({
            object: state.player,
            platform,
          })
        ) {
          state.player.velocity.y = -state.player.velocity.y;
        }
    
        if (
          platform.block &&
          hitSideOfPlatform({
            object: state.player,
            platform,
          })
        ) {
          state.player.velocity.x = 0;
        }
    
        // particles bounce
        state.particles.forEach((particle, index) => {
          if (
            isOnTopOfPlatformCircle({
              object: particle,
              platform,
            })
          ) {
            const bounce = 0.9;
            particle.velocity.y = -particle.velocity.y * 0.99;
    
            if (particle.radius - 0.4 < 0) state.particles.splice(index, 1);
            else particle.radius -= 0.4;
          }
    
          if (particle.ttl < 0) state.particles.splice(index, 1);
        });
    
        state.goombas.forEach((goomba) => {
          if (
            isOnTopOfPlatform({
              object: goomba,
              platform,
            })
          )
            goomba.velocity.y = 0;
        });
    
        state.hedgehoges.forEach((hedgehoge) => {
          if (
            isOnTopOfPlatform({
              object: hedgehoge,
              platform,
            })
          )
            hedgehoge.velocity.y = 0;
        });
        fireFlowers.forEach((fireFlower) => {
          if (
            isOnTopOfPlatform({
              object: fireFlower,
              platform,
            })
          )
            fireFlower.velocity.y = 0;
        });
      });
}