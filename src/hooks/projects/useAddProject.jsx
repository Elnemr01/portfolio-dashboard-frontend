import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addProject } from '@/services/projects/services'

export const useAddProject = () => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['addProject'],
        mutationFn: async (values) => await addProject(values),

        onSuccess: () => {
            toast.success('Project added successfully')
            navigate('/projects')
        },
        onError: () => {
            toast.error('Failed to add project')
        }
    })
}
