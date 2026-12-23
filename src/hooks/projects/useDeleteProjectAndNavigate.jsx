import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { deleteProject } from '@/services/projects/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useDeleteProjectAndNavigate = (id) => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['deleteProject'],
        mutationFn: async () => await deleteProject(id),

        onSuccess: () => {
            toast.success('Project deleted successfully')
            queryClient.invalidateQueries([QUERY_KEYS.projects])
            navigate('/projects')
        },
        onError: () => {
            toast.error('Failed to delete project')
        }
    })
}
