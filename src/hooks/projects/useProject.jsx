import { useQuery } from '@tanstack/react-query'
import { getProject } from '@/services/projects/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useProject = (id) => useQuery({
    queryKey: [QUERY_KEYS.project, id],
    queryFn: async () => await getProject(id),
})
