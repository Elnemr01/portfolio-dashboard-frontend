import client from '@/api/axios'

export const getSkills = async (page) =>
    await client.get(`/api/skills?page=${page}`).then(res => res.data)

export const addSkill = async (values) =>
    await client.post('/api/skills', values)

export const editSkill = async (id, values) =>
    await client.patch(`/api/skills/${id}`, values)

export const deleteSkill = async (id) =>
    await client.delete(`/api/skills/${id}`)
