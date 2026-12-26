// Her karenin bağlantıları 4 bitle tutulur: üst 1, sağ 2, alt 4, sol 8
export const DIRECTIONS = [
  { bit: 1, opposite: 4, dx: 0, dy: -1 },
  { bit: 2, opposite: 8, dx: 1, dy: 0 },
  { bit: 4, opposite: 1, dx: 0, dy: 1 },
  { bit: 8, opposite: 2, dx: -1, dy: 0 },
];

export const rotateMask = (mask, turns) => {
  const n = turns % 4;
  return ((mask << n) | (mask >> (4 - n))) & 15;
};

const neighbour = (index, { dx, dy }, size) => {
  const x = (index % size) + dx;
  const y = Math.floor(index / size) + dy;
  return x < 0 || y < 0 || x >= size || y >= size ? -1 : y * size + x;
};

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const sourceIndex = (size) => Math.floor((size * size) / 2) - (size % 2 ? 0 : size / 2);

// Merkezden büyüyen rastgele bir ağaç kurar, sonra kareleri karıştırır.
// Karıştırma çözümü bozmaz, bu yüzden her bulmaca çözülebilir.
export function createBoard(size) {
  const masks = Array(size * size).fill(0);
  const visited = new Set([sourceIndex(size)]);

  while (visited.size < masks.length) {
    const options = [];
    for (const from of visited) {
      for (const direction of DIRECTIONS) {
        const to = neighbour(from, direction, size);
        if (to >= 0 && !visited.has(to)) options.push({ from, to, direction });
      }
    }
    const { from, to, direction } = pick(options);
    masks[from] |= direction.bit;
    masks[to] |= direction.opposite;
    visited.add(to);
  }

  const tiles = masks.map((mask) => ({ mask, turns: Math.floor(Math.random() * 4) }));
  if (connectedTiles(tiles, size).size === tiles.length) tiles[0].turns += 1;
  return tiles;
}

// Modemden başlayıp iki ucu da birbirine bakan kabloları izler
export function connectedTiles(tiles, size) {
  const start = sourceIndex(size);
  const connected = new Set([start]);
  const queue = [start];

  while (queue.length) {
    const index = queue.shift();
    const mask = rotateMask(tiles[index].mask, tiles[index].turns);
    for (const direction of DIRECTIONS) {
      if (!(mask & direction.bit)) continue;
      const next = neighbour(index, direction, size);
      if (next < 0 || connected.has(next)) continue;
      if (rotateMask(tiles[next].mask, tiles[next].turns) & direction.opposite) {
        connected.add(next);
        queue.push(next);
      }
    }
  }
  return connected;
}

export const isEndpoint = (mask) => [1, 2, 4, 8].includes(mask);
