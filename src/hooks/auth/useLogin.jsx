import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { login as loginRequest } from '@/services/auth/services'
import { AUTH_STORAGE_KEY, AUTH_STORAGE_VALUE } from '@/constants/constants'

export const useLogin = () => {
    const navigate = useNavigate()
    return useMutation({
        mutationKey: ['login'],
        mutationFn: async (data) => await loginRequest(data),

        onSuccess: () => {
            toast.success('Login successful')
            localStorage.setItem(AUTH_STORAGE_KEY, AUTH_STORAGE_VALUE)
            navigate('/', { replace: true })
        },
        onError: () => {
            toast.error('Login failed')
        }
    })
}
