"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/icon";
import GameShell, { GameButton, GameMessage } from "../game-shell";
import { useBestScore } from "@/hooks/use-best-score";

const icons = ["laptop", "mouse", "keyboard", "printer", "chip", "nas", "ram", "monitor"];

function shuffledCards() {
  const cards = [...icons, ...icons];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function MemoryGame({ labels }) {
  const [cards, setCards] = useState(null);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [best, submitBest] = useBestScore("memory", { lowerIsBetter: true });
  const won = matched.length === icons.length;

  // Eşleşmeyen iki kart kısa bir süre açık kalır
  useEffect(() => {
    if (open.length < 2) return;
    const timer = setTimeout(() => setOpen([]), 800);
    return () => clearTimeout(timer);
  }, [open]);

  function start() {
    setCards(shuffledCards());
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }

  function flip(index) {
    if (open.length === 2 || open.includes(index) || matched.includes(cards[index])) return;
    if (open.length === 0) {
      setOpen([index]);
      return;
    }
    setMoves(moves + 1);
    if (cards[open[0]] === cards[index]) {
      setMatched([...matched, cards[index]]);
      setOpen([]);
      if (matched.length + 1 === icons.length) submitBest(moves + 1);
    } else {
      setOpen([open[0], index]);
    }
  }

  return (
    <GameShell
      stats={[
        { label: labels.moves, value: moves },
        { label: labels.best, value: best },
      ]}
      overlay={
        (!cards || won) && (
          <>
            {won && <GameMessage>{labels.memoryWon}</GameMessage>}
            <GameButton onClick={start}>{won ? labels.again : labels.start}</GameButton>
          </>
        )
      }
    >
      <div role="group" aria-label={labels.board} className="grid aspect-square grid-cols-4 gap-2 sm:gap-3">
        {(cards ?? Array(16).fill(null)).map((icon, index) => {
          const done = icon !== null && matched.includes(icon);
          const visible = done || open.includes(index);
          return (
            <button
              key={index}
              type="button"
              disabled={!cards}
              aria-label={visible ? icon : `${labels.card} ${index + 1}`}
              onClick={() => flip(index)}
              className={`grid place-items-center rounded-xl transition-colors duration-200 ${done ? "bg-[#7ee2a8] text-[#12112b]" : visible ? "bg-white text-[#12112b]" : "bg-rack-line hover:bg-blue"}`}
            >
              {visible && <Icon name={icon} className="size-1/2" />}
            </button>
          );
        })}
      </div>
    </GameShell>
  );
}
