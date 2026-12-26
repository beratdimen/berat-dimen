export const SIZE = 15;

export const VECTORS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPPOSITE = { up: "down", down: "up", left: "right", right: "left" };

const same = (a, b) => a[0] === b[0] && a[1] === b[1];

function placeFood(snake) {
  const free = [];
  for (let x = 0; x < SIZE; x++) {
    for (let y = 0; y < SIZE; y++) {
      if (!snake.some((part) => same(part, [x, y]))) free.push([x, y]);
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? null;
}

export function newGame() {
  const snake = [[7, 7], [6, 7], [5, 7]];
  return { snake, direction: "right", queue: [], food: placeFood(snake), score: 0, over: false };
}

// Hızlı basılan iki yön aynı adımda kaybolmasın diye sıraya alınır
export function turn(game, direction) {
  const last = game.queue.at(-1) ?? game.direction;
  if (direction === last || direction === OPPOSITE[last] || game.queue.length >= 2) return game;
  return { ...game, queue: [...game.queue, direction] };
}

export function step(game) {
  if (game.over) return game;
  const [direction = game.direction, ...queue] = game.queue;
  const [dx, dy] = VECTORS[direction];
  const head = [game.snake[0][0] + dx, game.snake[0][1] + dy];
  const ate = game.food !== null && same(head, game.food);
  const body = ate ? game.snake : game.snake.slice(0, -1);

  const hitWall = head.some((value) => value < 0 || value >= SIZE);
  if (hitWall || body.some((part) => same(part, head))) return { ...game, over: true };

  const snake = [head, ...body];
  const food = ate ? placeFood(snake) : game.food;
  return { snake, direction, queue, food, score: game.score + (ate ? 1 : 0), over: food === null };
}
