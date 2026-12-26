"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/icon";
import GameShell, { GameButton, GameMessage } from "../game-shell";
import { useBestScore } from "@/hooks/use-best-score";

const CELLS = 16;
const DURATION = 30;

function spawn() {
  const cells = Array(CELLS).fill(null);
  const count = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < count; i++) {
    cells[Math.floor(Math.random() * CELLS)] = Math.random() < 0.7 ? "bug" : "file";
  }
  return cells;
}

export default function BugHuntGame({ labels }) {
  const [status, setStatus] = useState("idle");
  const [cells, setCells] = useState(() => Array(CELLS).fill(null));
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(DURATION);
  const [best, submitBest] = useBestScore("bug-hunt");
  const playing = status === "playing";

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (time > 1) {
        setTime(time - 1);
        return;
      }
      setTime(0);
      setStatus("over");
      setCells(Array(CELLS).fill(null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [playing, time]);

  useEffect(() => {
    if (status === "over") submitBest(score);
  }, [status, score, submitBest]);

  // Son 10 saniyede böcekler hızlanır
  const speed = time > 20 ? 1100 : time > 10 ? 900 : 700;
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCells(spawn()), speed);
    return () => clearInterval(timer);
  }, [playing, speed]);

  function start() {
    setScore(0);
    setTime(DURATION);
    setCells(spawn());
    setStatus("playing");
  }

  function hit(index) {
    if (!playing || !cells[index]) return;
    setScore(Math.max(0, score + (cells[index] === "bug" ? 1 : -1)));
    setCells(cells.map((cell, i) => (i === index ? null : cell)));
  }

  return (
    <GameShell
      stats={[
        { label: labels.score, value: score },
        { label: labels.time, value: `${time} ${labels.seconds}` },
        { label: labels.best, value: best },
      ]}
      overlay={
        !playing && (
          <>
            {status === "over" && (
              <GameMessage>
                {labels.bugOver} {labels.score}: {score}
              </GameMessage>
            )}
            <GameButton onClick={start}>{status === "over" ? labels.again : labels.start}</GameButton>
          </>
        )
      }
    >
      <div role="group" aria-label={labels.board} className="grid aspect-square touch-manipulation grid-cols-4 gap-2 rounded-xl bg-[#0b0b22] p-2">
        {cells.map((cell, index) => (
          <button
            key={index}
            type="button"
            aria-label={cell ? labels[cell] : labels.empty}
            onPointerDown={() => hit(index)}
            onKeyDown={(event) => event.key === "Enter" && hit(index)}
            className={`grid place-items-center rounded-lg select-none ${cell === "bug" ? "bg-[#ffc857] text-[#12112b]" : cell === "file" ? "bg-[#7ee2a8] text-[#12112b]" : "bg-rack"}`}
          >
            {cell && <Icon name={cell} className="size-[62%]" />}
          </button>
        ))}
      </div>
    </GameShell>
  );
}
