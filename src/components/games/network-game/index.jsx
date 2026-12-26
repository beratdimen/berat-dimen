"use client";

import { useState } from "react";
import GameShell, { GameButton, GameMessage } from "../game-shell";
import Tile from "./tile";
import { connectedTiles, createBoard, isEndpoint, sourceIndex } from "./board";
import { useBestScore } from "@/hooks/use-best-score";

const levels = [
  { key: "easy", size: 4 },
  { key: "medium", size: 5 },
  { key: "hard", size: 7 },
];

export default function NetworkGame({ labels }) {
  const [size, setSize] = useState(5);
  const [tiles, setTiles] = useState(null);
  const [moves, setMoves] = useState(0);
  const [best, submitBest] = useBestScore(`network-${size}`, { lowerIsBetter: true });

  const connected = tiles ? connectedTiles(tiles, size) : new Set();
  const won = tiles !== null && connected.size === tiles.length;

  function start(nextSize = size) {
    setSize(nextSize);
    setTiles(createBoard(nextSize));
    setMoves(0);
  }

  function rotate(index) {
    if (won) return;
    const next = tiles.map((tile, i) => (i === index ? { ...tile, turns: tile.turns + 1 } : tile));
    setTiles(next);
    setMoves(moves + 1);
    if (connectedTiles(next, size).size === next.length) submitBest(moves + 1);
  }

  const overlay = !tiles ? (
    <GameButton onClick={() => start()}>{labels.start}</GameButton>
  ) : won ? (
    <>
      <GameMessage>{labels.networkWon}</GameMessage>
      <GameButton onClick={() => start()}>{labels.again}</GameButton>
    </>
  ) : null;

  return (
    <GameShell
      stats={[
        { label: labels.moves, value: moves },
        { label: labels.best, value: best },
      ]}
      overlay={overlay}
      controls={
        <div role="group" aria-label={labels.size} className="flex justify-center gap-2">
          {levels.map((level) => (
            <button
              key={level.key}
              type="button"
              aria-pressed={level.size === size}
              onClick={() => start(level.size)}
              className={`min-h-11 rounded-full px-5 font-medium ${level.size === size ? "bg-white text-[#12112b]" : "bg-rack-line hover:bg-white/30"}`}
            >
              {labels[level.key]}
            </button>
          ))}
        </div>
      }
    >
      <div
        role="group"
        aria-label={labels.board}
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
        className="grid aspect-square gap-1 rounded-xl bg-[#0b0b22] p-1.5"
      >
        {tiles?.map((tile, index) => (
          <Tile
            key={index}
            tile={tile}
            source={index === sourceIndex(size)}
            endpoint={isEndpoint(tile.mask)}
            online={connected.has(index)}
            label={`${labels.tile} ${index + 1}, ${connected.has(index) ? labels.online : labels.offline}`}
            onRotate={() => rotate(index)}
          />
        ))}
      </div>
    </GameShell>
  );
}
