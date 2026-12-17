import { describe, it, expect } from 'vitest'
// Imports the actual production module (it is dependency-free).
import { isNameBlocked, validateDisplayName } from '../../supabase/functions/_shared/displayName'

describe('isNameBlocked', () => {
  it.each([
    'fuck',
    'FuckYou',
    'xXfuckXx',
    'f_u.c-k',
    'f u c k',
    'fuuuuck',
    'asssss',
    'boooobs',
    'sh1t',
    'b1tch',
    'b!tch',
    'big ass',
    'big_ass',
    'nazi',
    'n4zi',
    'Hitler99',
    'admin',
    'Mod',
    'Official',
    'TriviaQuest',
    'trivia quest team',
  ])('blocks %s', (name) => {
    expect(isNameBlocked(name)).toBe(true)
  })

  it.each([
    'Alex',
    'Player_AB12CD',
    'classic',
    'Bass Player',
    'grape',
    'Dickens',
    'peacock',
    'raccoon',
    'tycoon',
    'analyst',
    'cucumber',
    'Sussex',
    'Essex',
    'homework',
    'modern',
    'shoe',
    'Supporter',
    'Spice Girl',
    'therapist',
    'Pass Hit',
    'Good Mood',
    'Bob',
    'basement',
    'swanky',
    'Class Act',
  ])('allows %s', (name) => {
    expect(isNameBlocked(name)).toBe(false)
  })
})

describe('validateDisplayName', () => {
  it('trims and accepts a clean name', () => {
    expect(validateDisplayName('  Quiz Whiz  ')).toEqual({ ok: true, name: 'Quiz Whiz' })
  })

  it('rejects non-strings', () => {
    expect(validateDisplayName(undefined)).toMatchObject({ ok: false, error: 'displayName is required' })
    expect(validateDisplayName(42)).toMatchObject({ ok: false })
  })

  it('enforces length after trimming', () => {
    expect(validateDisplayName('   ')).toMatchObject({ ok: false })
    expect(validateDisplayName('a'.repeat(21))).toMatchObject({ ok: false })
    expect(validateDisplayName('a'.repeat(20))).toMatchObject({ ok: true })
  })

  it('rejects disallowed characters', () => {
    expect(validateDisplayName('name<script>')).toMatchObject({ ok: false, error: 'Name contains invalid characters' })
  })

  it('rejects blocked names with a user-facing message', () => {
    expect(validateDisplayName('fuck off')).toEqual({ ok: false, error: "That name isn't allowed. Please choose another." })
  })
})
