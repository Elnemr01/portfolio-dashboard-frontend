import client from '@/api/axios'

export const buildFormData = (values) => {
    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('subtitle', values.subtitle);
    values.description.forEach((desc) => formData.append('description', desc));
    formData.append('status', values.status);
    formData.append('priority', values.priority);
    values.skills.forEach((skillId) => formData.append('skills', skillId));
    formData.append('github', values.github);
    formData.append('live', values.live);
    values.images.forEach((image) => formData.append('images', image));
    values.removedImageIds?.forEach((publicId) => formData.append('removedImageIds', publicId));
    return formData;
}

export const getProjects = async (page) =>
    await client.get(`/api/projects?page=${page}`).then(res => res.data)

export const getProject = async (id) =>
    await client.get(`/api/projects/${id}`).then(res => res.data)

export const addProject = async (values) =>
    await client.post('/api/projects', buildFormData(values), {
        headers: { 'Content-Type': 'multipart/form-data' },
    })

export const editProject = async (id, values) =>
    await client.patch(`/api/projects/${id}`, buildFormData(values), {
        headers: { 'Content-Type': 'multipart/form-data' },
    })

export const deleteProject = async (id) =>
    await client.delete(`/api/projects/${id}`)
