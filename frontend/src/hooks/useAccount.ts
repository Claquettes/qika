import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { ReviewMode, ReviewRating } from '../types/review'
import type { Word } from '../types/vocabulary'

export type Me = {
  email: string
  firstName: string | null
  pointsTotal: number
  streakCurrent: number
  streakBest: number
}

type Dashboard = {
  totalWordsUnlocked: number
  wordsDueToday: number
  totalPoints: number
  currentStreak: number
  bestStreak: number
  hardestWords: Word[]
  recentReviewActivity: { id: string; rating: ReviewRating; word: Word }[]
  accuracyByMode: { mode: ReviewMode; total: number; correct: number; accuracy: number }[]
}

export const useMe = () =>
  useQuery({ queryKey: ['me'], queryFn: async () => (await api.get<Me>('/users/me')).data })

export const useDashboard = () =>
  useQuery({
    queryKey: ['stats-dashboard'],
    queryFn: async () => (await api.get<Dashboard>('/stats/dashboard')).data,
  })
