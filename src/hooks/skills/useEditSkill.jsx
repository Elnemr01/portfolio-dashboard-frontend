import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { editSkill } from '@/services/skills/services'

export const useEditSkill = (id) => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['editkill'],
        mutationFn: async (values) => await editSkill(id, values),

        onSuccess: () => {
            toast.success('Skill edited successfully')
            navigate('/skills')
        },
        onError: () => {
            toast.error('Failed to edit skill')
        }
    })
}
