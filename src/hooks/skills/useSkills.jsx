import { useQuery } from '@tanstack/react-query'
import { getSkills } from '@/services/skills/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useSkills = (page) => useQuery({
    queryKey: [QUERY_KEYS.skills, page],
    queryFn: async () => await getSkills(page),
})
