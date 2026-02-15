import { canvas } from "../canvas";
import { Platform } from "../Platform";

export function createXtPlatform(platformDistance){
    return new Platform({
                x: platformDistance,
                y: canvas.height - stateImages.xtPlatformImage.height,
                image: stateImages.xtPlatformImage,
                block: true,
                text: platformDistance,
              })
}

export function createTPlatform(platformDistance){
     return new Platform({
                x: platformDistance,
                y: canvas.height - stateImages.tPlatformImage.height,
                image: stateImages.tPlatformImage,
                block: true,
              })
}

export function createLgPlatform(platformDistance, lgPlatformImage){
     return new Platform({
                x: platformDistance,
                y: canvas.height -lgPlatformImage.height,
                image: lgPlatformImage,
                block: true,
                text: platformDistance,
              })
}