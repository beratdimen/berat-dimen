"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/icon";
import GameShell, { GameButton, GameMessage } from "../game-shell";
import { newGame, SIZE, step, turn } from "./engine";
import { useBestScore } from "@/hooks/use-best-score";

const keys = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  w: "up", s: "down", a: "left", d: "right",
};
const cell = 100 / SIZE;

export default function SnakeGame({ labels }) {
  const [game, setGame] = useState(null);
  const [best, submitBest] = useBestScore("snake");
  const touch = useRef(null);
  const playing = game !== null && !game.over;
  const score = game?.score ?? 0;
  const speed = Math.max(80, 170 - score * 4);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setGame((current) => step(current)), speed);
    return () => clearInterval(timer);
  }, [playing, speed]);

  useEffect(() => {
    if (!playing) return;
    const onKeyDown = (event) => {
      const direction = keys[event.key];
      if (!direction) return;
      event.preventDefault();
      setGame((current) => turn(current, direction));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playing]);

  useEffect(() => {
    if (game?.over) submitBest(game.score);
  }, [game, submitBest]);

  const steer = (direction) => setGame((current) => (current ? turn(current, direction) : current));

  function onPointerUp(event) {
    if (!touch.current) return;
    const dx = event.clientX - touch.current.x;
    const dy = event.clientY - touch.current.y;
    touch.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? "right" : "left");
    else steer(dy > 0 ? "down" : "up");
  }

  const points = game?.snake.map(([x, y]) => `${(x + 0.5) * cell},${(y + 0.5) * cell}`).join(" ");

  return (
    <GameShell
      stats={[
        { label: labels.score, value: score },
        { label: labels.best, value: best },
      ]}
      overlay={
        !playing && (
          <>
            {game && (
              <GameMessage>
                {labels.snakeOver} {labels.score}: {score}
              </GameMessage>
            )}
            <GameButton onClick={() => setGame(newGame())}>{game ? labels.again : labels.start}</GameButton>
          </>
        )
      }
      controls={
        <div className="mx-auto grid w-44 grid-cols-3 gap-2 md:hidden">
          {[["up", "col-start-2"], ["left", "col-start-1 row-start-2"], ["down", "col-start-2 row-start-2"], ["right", "col-start-3 row-start-2"]].map(
            ([direction, position]) => (
              <button
                key={direction}
                type="button"
                aria-label={labels[direction]}
                onPointerDown={() => steer(direction)}
                className={`grid h-13 touch-manipulation place-items-center rounded-lg bg-rack-line active:bg-blue ${position}`}
              >
                <Icon name={direction} className="size-6" strokeWidth={2.6} />
              </button>
            ),
          )}
        </div>
      }
    >
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label={labels.board}
        onPointerDown={(event) => {
          touch.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={onPointerUp}
        className="aspect-square w-full touch-none rounded-xl bg-[#0b0b22]"
      >
        {game?.food && (
          <rect x={game.food[0] * cell + 1.2} y={game.food[1] * cell + 1.2} width={cell - 2.4} height={cell - 2.4} rx="1" fill="#ffc857" />
        )}
        {game && (
          <>
            <polyline points={points} fill="none" stroke="#0a7be4" strokeWidth={cell * 0.62} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={game.snake[0][0] * cell + 0.6} y={game.snake[0][1] * cell + 0.6} width={cell - 1.2} height={cell - 1.2} rx="1.4" fill="#2bd4ff" />
          </>
        )}
      </svg>
    </GameShell>
  );
}
