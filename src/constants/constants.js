export const statusOptions = [
    { value: 'completed', label: 'Completed' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'planned', label: 'Planned' }
]

export const statusColors = {
    completed: 'bg-green-100 text-green-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    planned: 'bg-gray-100 text-gray-800',
}

export const skillCategories = [
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'other', label: 'Other' }
]

export const categoryColors = {
    frontend: 'bg-blue-100 text-blue-800',
    backend: 'bg-green-100 text-green-800',
    devops: 'bg-yellow-100 text-yellow-800',
    default: 'bg-gray-100 text-gray-800',
}

export const HOME_ROUTES = [
    { path: '/projects', label: 'View Projects', description: 'Browse and manage all projects' },
    { path: '/add-project', label: 'Add Project', description: 'Create a new project entry' },
    { path: '/experiences', label: 'View Experiences', description: 'Browse and manage all experiences' },
    { path: '/add-experience', label: 'Add Experience', description: 'Create a new experience entry' },
    { path: '/skills', label: 'View Skills', description: 'Browse and manage all skills' },
    { path: '/add-skill', label: 'Add Skill', description: 'Create a new skill entry' },
]

export const QUERY_KEYS = {
    projects: 'projects',
    project: 'project',
    skills: 'skills',
    experiences: 'experiences',
    login: 'login',
}

export const AUTH_STORAGE_KEY = 'access'
export const AUTH_STORAGE_VALUE = 'loggedin'
