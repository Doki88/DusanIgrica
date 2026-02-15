import { GameStateManager } from "../GameStateManager";

export function saveCurrentGameState({
  player,
  platforms,
  goombas,
  pozadine,
  scrollOffset,
  key = 'main',
}) {
  const clonedPlayer = JSON.parse(JSON.stringify(player));

  const safePlatforms = platforms
    .filter(p => p && p.position)
    .map(p => ({
      x: p.position.x,
      y: p.position.y,
      imageKey: p.imageKey,
      block: p.block,
      kuca: p.kuca,
      width: p.width,
      height: p.height,
    }));

  const safePozadine = pozadine
    .filter(p => p && p.position && p.imageKey)
    .map(p => ({
      x: p.position.x,
      y: p.position.y,
      imageKey: p.imageKey,
      block: p.block,
      kuca: p.kuca,
      width: p.width,
      height: p.height,
    }));

  const safeGoombas = goombas
    .filter(g => g && g.position && g.velocity)
    .map(g => ({
      type: g.constructor?.name || 'Unknown',
      position: { x: g.position.x, y: g.position.y },
      velocity: { x: g.velocity.x, y: g.velocity.y },
      distance: g.distance ? { ...g.distance } : undefined,
      width: g.width,
      height: g.height,
      imageKey: g.imageKey,
    }));

  const savedState = {
    player: clonedPlayer,
    platforms: safePlatforms,
    pozadine: safePozadine,
    goombas: safeGoombas,
    scrollOffset,
  };

  GameStateManager.save(key, savedState);
}
