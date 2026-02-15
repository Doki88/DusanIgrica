import { canvas } from "../canvas";

export function drawEnergyBars(c, playerEnergy, bossEnergy) {
 
  const maxEnergy = 100;
  const barWidth = 300;
  const barHeight = 25;

  // PLAYER ENERGY (left)
  const playerBarX = 50;
  const playerBarY = 30;

  c.fillStyle = "black";
  c.fillRect(playerBarX - 2, playerBarY - 2, barWidth + 4, barHeight + 4);
  c.fillStyle = "red";
  c.fillRect(playerBarX, playerBarY, barWidth, barHeight);
  c.fillStyle = "lime";
  c.fillRect(playerBarX, playerBarY, (playerEnergy / maxEnergy) * barWidth, barHeight);

  c.font = "16px Arial";
  // c.fillStyle = "black";
  // c.fillText("Player", playerBarX, playerBarY - 8);

  // BOSS ENERGY (right)
  const bossBarX = canvas.width - barWidth - 50;
  const bossBarY = 30;

  c.fillStyle = "black";
  c.fillRect(bossBarX - 2, bossBarY - 2, barWidth + 4, barHeight + 4);
  c.fillStyle = "red";
  c.fillRect(bossBarX, bossBarY, barWidth, barHeight);
  c.fillStyle = "lime";
  c.fillRect(bossBarX, bossBarY, (bossEnergy / maxEnergy) * barWidth, barHeight);

  // c.fillStyle = "black";
  // c.fillText("Boss", bossBarX + barWidth - 50, bossBarY - 8);
}
