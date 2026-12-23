import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addSkill } from '@/services/skills/services'

export const useAddSkill = () => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['addSkill'],
        mutationFn: async (values) => await addSkill(values),

        onSuccess: () => {
            toast.success('Skill added successfully')
            navigate('/skills')
        },
        onError: () => {
            toast.error('Failed to add skill')
        }
    })
}
