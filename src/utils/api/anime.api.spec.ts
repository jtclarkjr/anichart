import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { MediaSeason } from '@/utils/types/anilist'
import { getCurrentSeason } from './anime.api'

afterEach(() => {
  vi.useRealTimers()
})

describe('getCurrentSeason', () => {
  it.each([2026, 2027, 2028, 2035])('rolls from Fall %i into the following winter', (year) => {
    vi.useFakeTimers({ toFake: ['Date'] })

    const cases = [
      [new Date(year, 10, 30, 23, 59, 59, 999), MediaSeason.FALL, year],
      [new Date(year, 11, 1), MediaSeason.WINTER, year + 1],
      [new Date(year, 11, 31, 23, 59, 59, 999), MediaSeason.WINTER, year + 1],
      [new Date(year + 1, 0, 1), MediaSeason.WINTER, year + 1]
    ] as const

    for (const [date, season, seasonYear] of cases) {
      vi.setSystemTime(date)
      expect(getCurrentSeason(), date.toString()).toEqual({ season, year: seasonYear })
    }
  })
})
