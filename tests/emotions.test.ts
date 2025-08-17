import { describe, it, expect } from 'vitest'
import { EMOTIONS } from '@/constants/emotions'

describe('EMOTIONS', () => {
  it('contains 40 items', () => {
    expect(EMOTIONS.length).toBe(40)
  })
  it('first 3 items match README spec (name/text)', () => {
    expect(EMOTIONS[0].name).toContain('普通')
    expect(EMOTIONS[0].text).toBe('おつかれさま')
    expect(EMOTIONS[1].name).toContain('嬉しい')
    expect(EMOTIONS[1].text).toBe('やったー！')
    expect(EMOTIONS[2].name).toContain('大喜び')
    expect(EMOTIONS[2].text).toBe('めっちゃ嬉しい♡')
  })
})
