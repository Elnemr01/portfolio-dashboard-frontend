import { useQuery } from '@tanstack/react-query'
import { getExperiences } from '@/services/experiences/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useExperiences = (page) => useQuery({
    queryKey: [QUERY_KEYS.experiences, page],
    queryFn: async () => await getExperiences(page),
})
