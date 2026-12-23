import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { deleteSkill } from '@/services/skills/services'
import { QUERY_KEYS } from '@/constants/constants'

export const useDeleteSkill = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['deleteSkill'],
        mutationFn: async (id) => await deleteSkill(id),

        onSuccess: () => {
            toast.success('Skill deleted successfully')
            queryClient.invalidateQueries([QUERY_KEYS.skills])
        },
        onError: () => {
            toast.error('Failed to delete skill')
        }
    })
}
