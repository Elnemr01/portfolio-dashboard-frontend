import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import client from '@/api/axios'

const statusColors = {
    completed: 'bg-green-100 text-green-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    planned: 'bg-gray-100 text-gray-800',
}

const ProjectDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const { data: response, isLoading, isError } = useQuery({
        queryKey: ['project', id],
        queryFn: async () => await client.get(`/api/projects/${id}`).then(res => res.data),
    })

    const project = response?.data ?? response

    const { mutate: deleteProject, isPending } = useMutation({
        mutationKey: ['deleteProject'],
        mutationFn: async () => await client.delete(`/api/projects/${id}`),

        onSuccess: () => {
            toast.success('Project deleted successfully')
            queryClient.invalidateQueries(['projects'])
            navigate('/projects')
        },
        onError: () => {
            toast.error('Failed to delete project')
        }
    })

    if (isLoading) return <div className="p-8 text-center">Loading project...</div>
    if (isError || !project) return <div className="p-8 text-center text-red-600">Error loading project</div>

    const imageCount = project.images?.length || 0

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow p-8">
                    <div className="flex items-center justify-between mb-6">
                        <Link to="/projects" className="text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                            ← Back to Projects
                        </Link>
                        <div className="flex gap-2">
                            <button
                                onClick={() => deleteProject()}
                                className="px-4 py-2 text-red-600 bg-white border border-red-300 rounded-lg hover:bg-red-50 transition-colors font-medium"
                            >
                                {isPending ? 'Deleting...' : 'Delete'}
                            </button>
                            <Link
                                state={{ id: project._id, data: project, edit: true }}
                                to="/add-project"
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                            >
                                Edit
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[project.status] || 'bg-gray-100 text-gray-800'}`}>
                            {project.status}
                        </span>
                    </div>

                    {project.subtitle && (
                        <p className="mt-1 text-gray-600">{project.subtitle}</p>
                    )}

                    <div className="mt-6">
                        <h3 className="text-sm font-medium text-gray-700 mb-2">
                            Images ({imageCount})
                        </h3>
                        {imageCount > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {project.images.map((image, index) => (
                                    <a
                                        key={image.publicId || index}
                                        href={image.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block rounded-lg overflow-hidden border border-gray-200 hover:ring-2 hover:ring-indigo-500 transition-all"
                                    >
                                        <img
                                            src={image.url}
                                            alt={`${project.title} ${index + 1}`}
                                            className="w-full h-40 object-cover"
                                        />
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">No images</p>
                        )}
                    </div>

                    {project.description?.length > 0 && (
                        <div className="mt-6">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
                            <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                                {project.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {project.skills?.length > 0 && (
                        <div className="mt-6">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">Skills</h3>
                            <div className="flex flex-wrap gap-1.5">
                                {project.skills.map((skill) => (
                                    <span
                                        key={skill._id || skill}
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700"
                                    >
                                        {skill.skillName || skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-1">GitHub</h3>
                            {project.github ? (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-indigo-600 hover:text-indigo-500 break-all"
                                >
                                    {project.github} ↗
                                </a>
                            ) : (
                                <p className="text-sm text-gray-500">Not provided</p>
                            )}
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-1">Live Link</h3>
                            {project.live ? (
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-indigo-600 hover:text-indigo-500 break-all"
                                >
                                    {project.live} ↗
                                </a>
                            ) : (
                                <p className="text-sm text-gray-500">Not provided</p>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-400 flex flex-wrap gap-4">
                        <span>Created: {new Date(project.createdAt).toLocaleString()}</span>
                        <span>Updated: {new Date(project.updatedAt).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetails
