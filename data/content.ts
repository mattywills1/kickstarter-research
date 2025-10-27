import { ContentData } from '../types';

export const content: ContentData = {
  "meta": {
    "title": "Kickstarter Tabletop — Guided Tour",
    "last_updated": "2025-10-27",
    "source_note": "Findings synthesized from two internal research reports covering the last 12–24 months."
  },
  "key_findings": [
    "Strong story worlds raise average pledge.",
    "Cute and party games succeed with clarity and speed to fun.",
    "$25–$39 is the clean entry lane for a family-casual, cards-first game.",
    "Hit 30–60% of goal on Day-1. Explain play in ~30 seconds.",
    "Offer late pledges to extend the tail. Make shipping US/EN-friendly."
  ],
  "price_recommendation": {
    "lane": "Entry $25–$39",
    "rationale": "Cards-first keeps costs down and friction low. Recent family-casual campaigns funded cleanly in this band with lean pledge ladders."
  },
  "next_steps": [
    "Choose one lane to prototype (Cute, Party, or Educational).",
    "Write a one-page rules overview + a 30-sec demo clip.",
    "Set a goal sized to a Day-1 target of 30–60%.",
    "Confirm US/UK/CA/AU/NZ shipping and VAT notes.",
    "Plan 2–3 meaningful updates per week.",
    "Turn on late pledges."
  ],
  "examples": [
    {
      "title": "Brandon Sanderson’s Cosmere® RPG",
      "url": "https://www.kickstarter.com/projects/brotherwise/the-stormlight-archive-rpg",
      "lane": "Control",
      "lesson": "Big world = big average pledge.",
      "bullets": [
        "Story: Epic lore with built-in fans.",
        "Pledge: Multiple premium bundles for superfans.",
        "Page/Momentum: Huge Day-1 from a primed email list."
      ],
      "metrics": { "funded_usd": 15149874, "backers": 55106, "avg_pledge_usd": 276, "core_price_lane": "Enthusiast+" }
    },
    {
      "title": "Altered TCG",
      "url": "https://www.kickstarter.com/projects/equinox-studio/altered-tcg",
      "lane": "Control",
      "lesson": "Collector tiers drive very high averages.",
      "bullets": [
        "Story: Fresh fantasy with competitive depth.",
        "Pledge: High-end bundles boosted spend.",
        "Page/Momentum: Clear value for collectors."
      ],
      "metrics": { "funded_usd": 6700000, "backers": 14997, "avg_pledge_usd": 447, "core_price_lane": "Enthusiast+" }
    },
    {
      "title": "Twisted Cryptids",
      "url": "https://www.kickstarter.com/projects/RamyBadie/twisted-cryptids",
      "lane": "Cute/Whimsical",
      "lesson": "Cute art + simple pitch = wide reach.",
      "bullets": [
        "Story: Adorable cryptids with mischief energy.",
        "Pledge: Base game with light add-ons.",
        "Page/Momentum: GIFs show the fun in seconds."
      ],
      "metrics": { "funded_usd": 3100000, "backers": 33210, "avg_pledge_usd": 93, "core_price_lane": "Entry/Sweet Spot" }
    },
    {
      "title": "Kalypso",
      "url": "https://www.kickstarter.com/projects/insideupgames/kalypso",
      "lane": "Educational/Real-World",
      "lesson": "Real-world stakes work when the promise is crisp.",
      "bullets": [
        "Story: Survive and rebuild after the flood.",
        "Pledge: Core tier + tasteful upgrades.",
        "Page/Momentum: Rulebook link and quick demo up front."
      ],
      "metrics": { "funded_usd": 279500, "backers": 2935, "avg_pledge_usd": 95, "core_price_lane": "Sweet Spot" }
    },
    {
      "title": "Root: The Homeland Expansion",
      "url": "https://www.kickstarter.com/projects/ledergames/the-next-root-expansion",
      "lane": "Control",
      "lesson": "Beloved original IPs can sustain large followings.",
      "bullets": [
        "Story: Woodland warfare with strong identity.",
        "Pledge: Clear core + expansion tiers.",
        "Page/Momentum: Fans converted fast."
      ],
      "metrics": { "funded_usd": 2400000, "backers": 20000, "avg_pledge_usd": 120, "core_price_lane": "Sweet Spot/Enthusiast" }
    },
    {
      "title": "DC20 RPG System",
      "url": "https://www.kickstarter.com/projects/thedungeoncoach/dc20",
      "lane": "Control",
      "lesson": "Creator reputation acts like an IP.",
      "bullets": [
        "Story: Familiar fantasy, new streamlined system.",
        "Pledge: Book tiers + bundles.",
        "Page/Momentum: YouTube audience primed Day-1."
      ],
      "metrics": { "funded_usd": 2200000, "backers": 20000, "avg_pledge_usd": 110, "core_price_lane": "Sweet Spot" }
    },
    {
      "title": "Terraria: The Board Game",
      "url": "https://www.kickstarter.com/projects/paperfortgames/terraria-the-board-game",
      "lane": "Control",
      "lesson": "Video game IPs bring ready fans.",
      "bullets": [
        "Story: Exploration and crafting from the hit game.",
        "Pledge: Core + expansions and add-ons.",
        "Page/Momentum: Cross-promo to gamer audience."
      ],
      "metrics": { "funded_usd": 2000000, "backers": 15000, "avg_pledge_usd": 133, "core_price_lane": "Sweet Spot/Enthusiast" }
    },
    {
      "title": "Return to the 7th Citadel",
      "url": "https://www.kickstarter.com/projects/seriouspoulp/return-to-the-7th-citadel-explore-build-you-are-the-hero",
      "lane": "Control",
      "lesson": "Narrative co-op shows how strong story fuels momentum.",
      "bullets": [
        "Story: Exploration and survival in a persistent world.",
        "Pledge: Clear core with expansions.",
        "Page/Momentum: Loyal audience + quickstart materials."
      ],
      "metrics": { "core_price_lane": "Sweet Spot/Enthusiast" }
    }
  ]
};