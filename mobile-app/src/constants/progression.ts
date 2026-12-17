// Levels 5/8/10/17/23/40/50 mirror LEVEL_PERKS in the backend's
// _shared/types.ts. Those perks used to apply only to quest rounds, so most of
// this table described something a player would never see; create-round now
// applies them to Classic.
//
// Every entry must be something the app actually grants at that level. The
// Daily Challenge, Science, Hard difficulty and the medium-difficulty XP rate
// are available from level 1, and nothing implements a "streak flame", so
// those entries were removed rather than promise players an unlock they
// already have or never get. Level 30 matches AVATAR_STAGES.
export const LEVEL_UNLOCKS = [
  { level: 5, label: 'Higher Life Cap', detail: 'Classic rounds can hold up to 6 lives' },
  { level: 8, label: 'Starting Shield', detail: 'Classic rounds begin with 1 shield' },
  { level: 10, label: 'Second Hammer Slot', detail: 'Classic rounds begin with 2 hammers' },
  { level: 17, label: 'Extra Life Start', detail: 'Classic rounds begin with 4 lives' },
  { level: 23, label: 'Higher Life Cap II', detail: 'Classic rounds can hold up to 7 lives' },
  { level: 30, label: 'Sage Avatar', detail: 'A new avatar stage and knowledge rank' },
  { level: 40, label: 'Third Hammer Slot', detail: 'Classic rounds begin with 3 hammers' },
  { level: 50, label: 'Five-Life Start', detail: 'Classic rounds begin with 5 lives' },
] as const

export const KNOWLEDGE_RANKS = [
  { minLevel: 1, title: 'Curious' },
  { minLevel: 5, title: 'Apprentice' },
  { minLevel: 10, title: 'Scholar' },
  { minLevel: 20, title: 'Strategist' },
  { minLevel: 30, title: 'Sage' },
  { minLevel: 40, title: 'Mastermind' },
  { minLevel: 50, title: 'Trivia Legend' },
] as const

export function getNextLevelUnlock(level: number) {
  return LEVEL_UNLOCKS.find((unlock) => unlock.level > level) ?? null
}

export function getKnowledgeRank(level: number) {
  let rank: (typeof KNOWLEDGE_RANKS)[number] = KNOWLEDGE_RANKS[0]
  for (const candidate of KNOWLEDGE_RANKS) {
    if (level >= candidate.minLevel) rank = candidate
    else break
  }
  return rank
}
