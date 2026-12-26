import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { Category } from '../types/vocabulary'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get<Category[]>('/categories')).data,
  })
}
