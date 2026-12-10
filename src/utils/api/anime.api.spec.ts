import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { MediaSeason } from '@/utils/types/anilist'
import { getCurrentSeason } from './anime.api'

afterEach(() => {
  vi.useRealTimers()
})

describe('getCurrentSeason', () => {
  it.each([
    { date: new Date(2026, 10, 30, 23, 59, 59, 999), season: MediaSeason.FALL, year: 2026 },
    { date: new Date(2026, 11, 1), season: MediaSeason.WINTER, year: 2027 },
    { date: new Date(2026, 11, 31, 23, 59, 59, 999), season: MediaSeason.WINTER, year: 2027 },
    { date: new Date(2027, 0, 1), season: MediaSeason.WINTER, year: 2027 }
  ])('returns $season $year on $date', ({ date, season, year }) => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(date)

    expect(getCurrentSeason()).toEqual({ season, year })
  })
})
