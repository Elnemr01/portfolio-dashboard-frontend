import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { editExperience } from '@/services/experiences/services'

export const useEditExperience = (id) => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['editExperience'],
        mutationFn: async (values) => await editExperience(id, values),

        onSuccess: () => {
            toast.success('Experience edited successfully')
            navigate('/experiences')
        },
        onError: () => {
            toast.error('Failed to edit experience')
        }
    })
}
