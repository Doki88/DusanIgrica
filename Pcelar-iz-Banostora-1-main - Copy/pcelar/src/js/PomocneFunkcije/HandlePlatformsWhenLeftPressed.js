import { state, stateFinalBoss } from "../Podaci/State";
import { hitSideOfPlatform } from "../utils";

export function HandlePlatformsWhenLeftPressed() {
          for (let i = 0; i < state.platforms.length; i++) {
            const platform = state.platforms[i];
            platform.velocity.x = state.player.speed;
    
            if (
              platform.block &&
              hitSideOfPlatform({
                object: state.player,
                platform,
              })
            ) {
              state.platforms.forEach((platform) => {
                platform.velocity.x = 0;
              });
    
              state.hitSide = true;
              break;
            }
          }
}

export function HandlePlatformsWhenRightPressed() {
          for (let i = 0; i < state.platforms.length; i++) {
            const platform = state.platforms[i];
            platform.velocity.x = -state.player.speed;
    
            if (
              platform.block &&
              hitSideOfPlatform({
                object: state.player,
                platform,
              })
            ) {
              state.platforms.forEach((platform) => {
                platform.velocity.x = 0;
              });
               
              state.hitSide = true;
              break;
            }
          }
}


////////////////////////////////////////
//Level2 platforms
export function HandleLevel2PlatformsWhenRightPressed() {
   
          for (let i = 0; i < stateFinalBoss.platforms.length; i++) {
            const platform = stateFinalBoss.platforms[i];
            platform.velocity.x = -state.player.speed;
             platform.position.x -= state.player.speed;
          
             //state.player.velocity.y -= 22;
            if (
              platform.block &&
              hitSideOfPlatform({
                object: state.player,
                platform,
              })
            ) {
              stateFinalBoss.platforms.forEach((platform) => {
                platform.velocity.x = 0;
              });
               
              state.hitSide = true;
              break;
            }
          }
}

export function HandleLevel2PlatformsWhenLeftPressed() {
   
          for (let i = 0; i < stateFinalBoss.platforms.length; i++) {
            const platform = stateFinalBoss.platforms[i];
            platform.velocity.x = +state.player.speed;
             platform.position.x += state.player.speed;
              //state.player.velocity.y -= 22;
            if (
              platform.block &&
              hitSideOfPlatform({
                object: state.player,
                platform,
              })
            ) {
              stateFinalBoss.platforms.forEach((platform) => {
                platform.velocity.x = 0;
              });
               
              state.hitSide = true;
              break;
            }
          }
}