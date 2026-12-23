import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { deleteProject } from '@/services/projects/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useDeleteProject = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['deleteProject'],
        mutationFn: async (id) => await deleteProject(id),

        onSuccess: () => {
            toast.success('Project deleted successfully')
            queryClient.invalidateQueries([QUERY_KEYS.projects])
        },
        onError: () => {
            toast.error('Failed to delete project')
        }
    })
}
