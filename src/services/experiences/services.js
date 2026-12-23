import client from '@/api/axios'

export const getExperiences = async (page) =>
    await client.get(`/api/experiences?page=${page}`).then(res => res.data)

export const addExperience = async (values) =>
    await client.post('/api/experiences', values)

export const editExperience = async (id, values) =>
    await client.patch(`/api/experiences/${id}`, values)

export const deleteExperience = async (id) =>
    await client.delete(`/api/experiences/${id}`)
