 
import { Platform } from "./Platform";
import { Player } from "./Player";
 
import { Goomba } from "./Goomba";
import { DebeloKrme } from "./Model/DebeloKrme";
import { MalaSvinja1 } from "./Model/MalaSvinja1";
import { SvinjaPrva } from "./Model/SvinjaPrva";
import { Hedgehog } from "./Hedgehog";
import { Dog } from "./Dog";
import { GenericObject } from "./GenericObject";

// Add any other enemy types here
export const EnemyClasses = {
  Goomba,
  DebeloKrme,
  MalaSvinja1,
  SvinjaPrva,
  Hedgehog,
  Dog,
};

 
export const GameStateManager = {
    states: {},

    save(name, { player, platforms, goombas, pozadine, scrollOffset }) {

        let brojac = 0;
        this.states[name] = {
            player: {
            position: { ...player.position },
            velocity: { ...player.velocity },
            powerUps: { ...player.powerUps },
            invincible: player.invincible,
            },

           
            platforms: (platforms || [])
            .filter(p => p && p.position)
            .map(p => ({
                x: p.position.x,
                y: p.position.y,
                block: p.block,
                text: p.text,
            })),

            pozadine: (pozadine || [])
            .filter(g => g && g.position && g.imageKey)
            .map(g => ({
                x: g.position.x,
                y: g.position.y,
                imageKey: g.imageKey,
                kuca: g.kuca,
                block: g.block,
            })),

            goombas: (goombas || [])
            .filter(e => e && e.position && e.constructor)
            .map(e => ({
                type: e.constructor.name,
                position: { ...e.position },
                velocity: { ...e.velocity },
                distance: { ...e.distance },
                currentSprite:
                e.currentSprite === e.sprites?.stand?.left ? 'left' : 'right',
            })),

            scrollOffset,
        };
        
    },

  load(name, images) {
    const state = this.states[name];
 
    if (!state) return null;

    const player = new Player();
    player.position = { ...state.player.position };
    player.velocity = { ...state.player.velocity };
    player.powerUps = { ...state.player.powerUps };
    player.invincible = state.player.invincible;

 
    const platforms = state.platforms.map(p =>
      new Platform({
        x: p.x,
        y: p.y,
        image: images.lgPlatformImage, // or any logic to assign correct image
        block: p.block,
        text: p.text,
      })
    );

    const goombas = state.goombas.map(eData => {
      const EnemyClass = EnemyClasses[eData.type];
      if (!EnemyClass) {
        console.warn(`Unknown enemy type: ${eData.type}`);
        return null;
      }

      const enemy = new EnemyClass({
        position: eData.position,
        velocity: eData.velocity,
        distance: eData.distance,
      });

      if (enemy.sprites?.stand) {
        enemy.currentSprite = enemy.sprites.stand[eData.currentSprite];
      }

      return enemy;
    }).filter(Boolean); // remove any nulls

    const pozadine = state.pozadine
  .filter(g => g.imageKey && images[g.imageKey]) // ✅ skip if no imageKey or image missing
  .map(g =>
    new GenericObject({
      x: g.x,
      y: g.y,
      image: images[g.imageKey],
      imageKey: g.imageKey,
      kuca: g.kuca,
      block: g.block,
    })
  );



    return {
      player,
      platforms,
      goombas,
      pozadine,
      scrollOffset: state.scrollOffset,
    };
  },
};

