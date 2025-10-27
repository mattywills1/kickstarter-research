import { Example, Lane } from './types';

const PALETTES: Record<Lane | 'default', string[][]> = {
  "Cute/Whimsical": [
    ["#ff62c3","#5de4c7"],["#ff8bd7","#6ee7f9"],["#ffd1dc","#a0f0e0"],
    ["#fda4af","#93c5fd"],["#f6d365","#fda085"],["#b8ffcb","#86e7ff"]
  ],
  "Mischief/Party": [
    ["#ffc857","#ff6b35"],["#ffe29a","#ffa751"],["#ff9f1c","#fb5607"],
    ["#ffd166","#ef476f"],["#f9c74f","#f94144"],["#f4a261","#e76f51"]
  ],
  "Educational/Real-World": [
    ["#4cc9f0","#72efdd"],["#90dbf4","#97f9f9"],["#56cfe1","#48bfe3"],
    ["#00b4d8","#80ffdb"],["#38a3a5","#57cc99"],["#06d6a0","#118ab2"]
  ],
  "Control": [
    ["#a78bfa","#7dd3fc"],["#c084fc","#60a5fa"],["#8b5cf6","#22d3ee"],
    ["#b692f6","#86efac"],["#93c5fd","#f0abfc"],["#d8b4fe","#67e8f9"]
  ],
  "default": [
    ["#8ec5fc","#e0c3fc"],["#fad0c4","#ffd1ff"],["#84fab0","#8fd3f4"],
    ["#fccb90","#d57eeb"],["#f6d365","#fda085"],["#c2e9fb","#a1c4fd"]
  ]
};

// Simple string hash for stable selection
function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0; // Convert to 32bit integer
  }
  return Math.abs(h);
}

export function gradientFor(example: Example): { g1: string; g2: string; } {
  const lane = example.lane;
  const pool = PALETTES[lane] || PALETTES.default;
  const idx = hashStr(example.title) % pool.length;
  const [g1, g2] = pool[idx];
  return { g1, g2 };
}
