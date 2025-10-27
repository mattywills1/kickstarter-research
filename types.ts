
export type Lane = "Control" | "Cute/Whimsical" | "Mischief/Party" | "Educational/Real-World";

export interface Metrics {
  funded_usd?: number;
  backers?: number;
  avg_pledge_usd?: number;
  core_price_lane: string;
}

export interface Example {
  title: string;
  url: string;
  lane: Lane;
  lesson: string;
  bullets: string[];
  metrics: Metrics;
}

export interface ContentData {
  meta: {
    title: string;
    last_updated: string;
    source_note: string;
  };
  key_findings: string[];
  price_recommendation: {
    lane: string;
    rationale: string;
  };
  next_steps: string[];
  examples: Example[];
}