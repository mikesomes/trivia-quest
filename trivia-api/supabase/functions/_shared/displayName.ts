// Display-name validation, including a moderation blocklist. Names are shown
// publicly on leaderboards, so App Store guideline 1.2 (user-generated
// content) applies. No imports, so Node-based unit tests exercise the exact
// code update-profile runs (see __tests__/unit/displayName.test.ts).
//
// Matching, after lowercasing and undoing common leetspeak ("sh1t"):
// - BLOCKED_STEMS are offensive wherever they appear, so they are matched as
//   substrings of each word ("xXfuckXx"). Words are matched one at a time,
//   because joining them invents terms across the gap ("Pass Hit"). The
//   joined form is checked only when a name is spelled out in fragments of
//   one or two letters ("f u c k", "fu_ck").
// - BLOCKED_WORDS are only offensive as a whole word ("ass" but not "class"),
//   so they must equal a word exactly.
// Stretched spellings are caught by also comparing with letter runs squeezed
// to two ("asssss" -> "ass") and, for stems with no doubled letter, to one
// ("fuuuck" -> "fuck"). Squeezing to one is never applied to whole words, or
// to terms with a real double letter: it would turn "mood" into "mod" and
// "Bob" into a match for "boob".
//
// Known trade-off: substring matching blocks a few innocent names
// ("Scunthorpe", "shiitake"). The player sees a clear message and picks
// another name; the reverse failure is an offensive name on a public board.

export const DISPLAY_NAME_MIN = 1
export const DISPLAY_NAME_MAX = 20
const ALLOWED_CHARS = /^[a-zA-Z0-9 _\-!.]+$/

const BLOCKED_STEMS = [
  'fuck', 'shit', 'cunt', 'nigg', 'niga', 'faggot', 'retard', 'whore', 'slut',
  'bitch', 'twat', 'wanker', 'wanking', 'jizz', 'porn', 'penis', 'vagina',
  'pedophil', 'paedophil', 'molest', 'hitler', 'kike', 'tranny', 'wetback',
  'beaner', 'kkk', 'siegheil', 'motherf', 'bollock', 'asshole', 'dildo',
  'blowjob', 'handjob', 'cumshot', 'clit', 'orgasm',
]

const BLOCKED_WORDS = [
  'ass', 'arse', 'fag', 'fags', 'dick', 'dicks', 'cock', 'cocks', 'pussy',
  'rape', 'raped', 'rapes', 'rapist', 'nazi', 'nazis', 'spic', 'spics',
  'chink', 'chinks', 'gook', 'gooks', 'coon', 'coons', 'dyke', 'dykes', 'cum',
  'tits', 'titty', 'titties', 'boob', 'boobs', 'anal', 'anus', 'heil', 'nonce',
  'homo', 'sex', 'sexy', 'nude', 'nudes', 'pedo', 'pedos', 'semen', 'boner',
  'damn', 'crap', 'piss', 'prick', 'skank', 'hoe', 'hoes', 'thot', 'incel',
  'isis', 'wank',
  // Names that would let a player pass as staff or as the app itself.
  'admin', 'administrator', 'moderator', 'mod', 'mods', 'official', 'staff',
  'support', 'triviaquest',
]

// Reserved even when written as two words ("Trivia Quest Team").
const RESERVED_JOINED = ['triviaquest']

const LEET: Record<string, string> = { '0': 'o', '1': 'i', '!': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g' }

function deLeet(s: string): string {
  return s.toLowerCase().replace(/[0-9!]/g, (c) => LEET[c] ?? c)
}

const squeezeToTwo = (s: string) => s.replace(/(.)\1{2,}/g, '$1$1')
const squeezeToOne = (s: string) => s.replace(/(.)\1+/g, '$1')
const hasDoubleLetter = (s: string) => /(.)\1/.test(s)

function containsStem(text: string): boolean {
  const two = squeezeToTwo(text)
  const one = squeezeToOne(text)
  return BLOCKED_STEMS.some((stem) =>
    text.includes(stem) || two.includes(stem) || (!hasDoubleLetter(stem) && one.includes(stem))
  )
}

const BLOCKED_WORD_SET = new Set(BLOCKED_WORDS)

/** True if the name contains a blocked or reserved term. */
export function isNameBlocked(name: string): boolean {
  const words = deLeet(name).split(/[^a-z]+/).filter(Boolean)
  const joined = words.join('')

  if (words.some((w) => BLOCKED_WORD_SET.has(w) || BLOCKED_WORD_SET.has(squeezeToTwo(w)))) return true
  if (words.some(containsStem)) return true
  if (words.some((w) => w.length <= 2) && containsStem(joined)) return true
  if (RESERVED_JOINED.some((r) => joined.includes(r))) return true
  return false
}

export type DisplayNameResult = { ok: true; name: string } | { ok: false; error: string }

/** Trim and validate a requested display name. */
export function validateDisplayName(raw: unknown): DisplayNameResult {
  if (typeof raw !== 'string') return { ok: false, error: 'displayName is required' }
  const name = raw.trim()
  if (name.length < DISPLAY_NAME_MIN || name.length > DISPLAY_NAME_MAX) {
    return { ok: false, error: `Name must be ${DISPLAY_NAME_MIN}–${DISPLAY_NAME_MAX} characters` }
  }
  if (!ALLOWED_CHARS.test(name)) return { ok: false, error: 'Name contains invalid characters' }
  if (isNameBlocked(name)) return { ok: false, error: "That name isn't allowed. Please choose another." }
  return { ok: true, name }
}
