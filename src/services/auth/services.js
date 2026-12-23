import client from '@/api/axios'

export const login = async (data) =>
    await client.post('/api/access', data)
