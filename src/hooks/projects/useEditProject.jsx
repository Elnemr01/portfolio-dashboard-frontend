import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { editProject } from '@/services/projects/services'

export const useEditProject = (id) => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['editProject'],
        mutationFn: async (values) => await editProject(id, values),

        onSuccess: () => {
            toast.success('Project edited successfully')
            navigate('/projects')
        },
        onError: () => {
            toast.error('Failed to edit project')
        }
    })
}
