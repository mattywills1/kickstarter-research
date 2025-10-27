
import { Lane } from './types';

export const LANES: Lane[] = ["Cute/Whimsical", "Mischief/Party", "Educational/Real-World", "Control"];

type LaneStyle = {
  text: string;
  background: string;
  gradient: string;
};

export const LANE_STYLES: Record<Lane, LaneStyle> = {
  "Cute/Whimsical": {
    text: "text-[#ff62c3]",
    background: "bg-[#ff62c3]",
    gradient: "from-[#ff62c3] to-[#5de4c7]",
  },
  "Mischief/Party": {
    text: "text-[#ffc857]",
    background: "bg-[#ffc857]",
    gradient: "from-[#ffc857] to-[#ff6b35]",
  },
  "Educational/Real-World": {
    text: "text-[#4cc9f0]",
    background: "bg-[#4cc9f0]",
    gradient: "from-[#4cc9f0] to-[#72efdd]",
  },
  "Control": {
    text: "text-[#a78bfa]",
    background: "bg-[#a78bfa]",
    gradient: "from-[#a78bfa] to-[#8b5cf6]",
  },
};
