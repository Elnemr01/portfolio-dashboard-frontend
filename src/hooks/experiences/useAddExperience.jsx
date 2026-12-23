import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addExperience } from '@/services/experiences/services'

export const useAddExperience = () => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['addExperience'],
        mutationFn: async (values) => await addExperience(values),

        onSuccess: () => {
            toast.success('Experience added successfully')
            navigate('/experiences')
        },
        onError: () => {
            toast.error('Failed to add experience')
        }
    })
}
