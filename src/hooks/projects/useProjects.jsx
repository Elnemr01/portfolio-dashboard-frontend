import { useQuery } from '@tanstack/react-query'
import { getProjects } from '@/services/projects/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useProjects = (page) => useQuery({
    queryKey: [QUERY_KEYS.projects, page],
    queryFn: async () => await getProjects(page),
})
