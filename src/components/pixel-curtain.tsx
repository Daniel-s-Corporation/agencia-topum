"use client";

import { motion } from "motion/react";
import { useState } from "react";

export const CURTAIN_SWEEP = 0.55;
export const CURTAIN_NOISE = 0.25;
export const CURTAIN_TILE = 0.16;
export const CURTAIN_DURATION = CURTAIN_SWEEP + CURTAIN_NOISE + CURTAIN_TILE;

type Tile = { id: number; left: number; top: number; delay: number };

function buildTiles() {
  const { innerWidth: width, innerHeight: height } = window;
  const size = Math.max(56, Math.ceil(Math.max(width, height) / 12));
  const cols = Math.ceil(width / size);
  const rows = Math.ceil(height / size);

  const tiles: Tile[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      tiles.push({
        id: tiles.length,
        left: col * size,
        top: row * size,
        // A top-down wavefront with a noisy edge.
        delay: (row / Math.max(rows - 1, 1)) * CURTAIN_SWEEP + Math.random() * CURTAIN_NOISE,
      });
    }
  }
  return { tiles, size };
}

// Free-package take on the Motion+ "pixels" curtain: tiles fill in to cover the
// view, then clear out in the same order to reveal what is underneath.
export function PixelCurtain({ revealing }: { revealing: boolean }) {
  const [{ tiles, size }] = useState(buildTiles);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {tiles.map((tile) => (
        <motion.div
          key={tile.id}
          className="absolute bg-brand-yellow"
          // The extra pixel hides hairline seams at fractional zoom levels.
          style={{ left: tile.left, top: tile.top, width: size + 1, height: size + 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: revealing ? 0 : 1 }}
          transition={{ duration: CURTAIN_TILE, delay: tile.delay, ease: "linear" }}
        />
      ))}
    </div>
  );
}
