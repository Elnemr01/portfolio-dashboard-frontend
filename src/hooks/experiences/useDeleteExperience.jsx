import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { deleteExperience } from '@/services/experiences/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useDeleteExperience = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['deleteExperience'],
        mutationFn: async (id) => await deleteExperience(id),

        onSuccess: () => {
            toast.success('Experience deleted successfully')
            queryClient.invalidateQueries([QUERY_KEYS.experiences])
        },
        onError: () => {
            toast.error('Failed to delete experience')
        }
    })
}
