import NetworkGame from "./network-game";
import BugHuntGame from "./bug-hunt-game";
import MemoryGame from "./memory-game";
import SnakeGame from "./snake-game";

const components = {
  network: NetworkGame,
  "bug-hunt": BugHuntGame,
  memory: MemoryGame,
  snake: SnakeGame,
};

export default function Game({ slug, labels }) {
  const Component = components[slug];
  return <Component labels={labels} />;
}
