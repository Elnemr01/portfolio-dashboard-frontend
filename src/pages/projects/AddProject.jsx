import { useFormik } from 'formik'
import { Link, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useState } from 'react'
import Pagination from '@/components/pagination/Pagination'
import { statusOptions } from '@/constants/constants'
import { useSkills } from '@/hooks/skills/useSkills'
import { useAddProject } from '@/hooks/projects/useAddProject'
import { useEditProject } from '@/hooks/projects/useEditProject'

const AddProject = () => {
    const location = useLocation();

    const [page,setPage]=useState(1);
    const id= location?.state?.id;
    const data = location?.state?.data;
    const edit = location?.state?.edit;

    const { data: skillsList, isLoading: skillsLoading } = useSkills(page)

    const { mutate: addProject, isPending } = useAddProject()

    // edit project
    const { mutate: editProject, isPending: editPending } = useEditProject(id)

    const formik = useFormik({
        initialValues: edit ? {
            title: data.title,
            subtitle: data.subtitle || '',
            description: data.description?.length ? data.description : [''],
            status: data.status || 'completed',
            priority: data.priority ?? 0,
            skills: data.skills?.map((s) => s._id || s) || [],
            github: data.github || '',
            live: data.live || '',
            images: [],
            removedImageIds: []
        } : {
            title: '',
            subtitle: '',
            description: [''],
            status: 'completed',
            priority: 0,
            skills: [],
            github: '',
            live: '',
            images: [],
            removedImageIds: []
        },
        onSubmit: (values) => {
            if (edit) {
                editProject(values);
            } else {
                addProject(values);
            }
        }
    })

    const existingImages = edit && data.images?.length
        ? data.images.filter((image) => !formik.values.removedImageIds.includes(image.publicId))
        : [];

    const maxNewImages = Math.max(0, 10 - existingImages.length);

    // description array handlers
    const handleDescriptionChange = (index, value) => {
        const updated = [...formik.values.description];
        updated[index] = value;
        formik.setFieldValue('description', updated);
    }

    const addDescriptionField = () => {
        formik.setFieldValue('description', [...formik.values.description, '']);
    }

    const removeDescriptionField = (index) => {
        const updated = formik.values.description.filter((_, i) => i !== index);
        formik.setFieldValue('description', updated.length ? updated : ['']);
    }

    // skills toggle handler
    const toggleSkill = (skillId) => {
        const current = formik.values.skills;
        if (current.includes(skillId)) {
            formik.setFieldValue('skills', current.filter((s) => s !== skillId));
        } else {
            formik.setFieldValue('skills', [...current, skillId]);
        }
    }

    // images handler
    const handleImagesChange = (e) => {
        const picked = Array.from(e.target.files || []);
        const combined = [...formik.values.images];
        picked.forEach((file) => {
            const exists = combined.some(
                (f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified
            );
            if (!exists) combined.push(file);
        });
        if (combined.length > maxNewImages) {
            toast.error(`You can upload a maximum of 10 images (${maxNewImages} new allowed)`);
            formik.setFieldValue('images', combined.slice(0, maxNewImages));
        } else {
            formik.setFieldValue('images', combined);
        }
        e.target.value = '';
    }

    const removeImage = (index) => {
        formik.setFieldValue('images', formik.values.images.filter((_, i) => i !== index));
    }

    // existing image removal handler (edit mode)
    const removeExistingImage = (publicId) => {
        formik.setFieldValue('removedImageIds', [...formik.values.removedImageIds, publicId]);
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{edit ? 'Edit' : 'Add'} Project</h2>
                            <p className="mt-1 text-gray-600">Add a new project to your portfolio</p>
                        </div>
                        <Link to="/projects" className="text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                            ← Back to Projects
                        </Link>
                    </div>

                    <form onSubmit={formik.handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                                Title
                            </label>
                            <input
                                id="title"
                                name="title"
                                type="text"
                                required
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                placeholder="e.g., Portfolio Website"
                            />
                        </div>

                        <div>
                            <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 mb-1">
                                Subtitle
                            </label>
                            <input
                                id="subtitle"
                                name="subtitle"
                                type="text"
                                required
                                value={formik.values.subtitle}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                placeholder="e.g., A personal portfolio built with MERN stack"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <div className="space-y-2">
                                {formik.values.description.map((desc, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={desc}
                                            required
                                            onChange={(e) => handleDescriptionChange(index, e.target.value)}
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                            placeholder={`Point ${index + 1}`}
                                        />
                                        {formik.values.description.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeDescriptionField(index)}
                                                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={addDescriptionField}
                                className="mt-2 text-sm text-indigo-600 hover:text-indigo-500 font-medium"
                            >
                                + Add another point
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    name="status"
                                    value={formik.values.status}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors bg-white"
                                >
                                    {statusOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                                    Priority
                                </label>
                                <input
                                    id="priority"
                                    name="priority"
                                    type="number"
                                    min="0"
                                    required
                                    value={formik.values.priority}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                    placeholder="0"
                                />
                                <p className="mt-1 text-xs text-gray-500">Number used to order projects · defaults to 0</p>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-1">
                                Images
                            </label>
                            {edit && existingImages.length > 0 && (
                                <div className="mb-3">
                                    <p className="text-xs text-gray-500 mb-2">Current images ({existingImages.length})</p>
                                    <div className="flex flex-wrap gap-3">
                                        {existingImages.map((image) => (
                                            <div key={image.publicId} className="relative w-20">
                                                <img
                                                    src={image.url}
                                                    alt="Project"
                                                    className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeExistingImage(image.publicId)}
                                                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center hover:bg-red-700 transition-colors"
                                                    aria-label="Delete image"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Images marked for deletion are removed when you save.
                                    </p>
                                </div>
                            )}
                            <input
                                id="images"
                                name="images"
                                type="file"
                                multiple
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImagesChange}
                                disabled={maxNewImages === 0}
                                className="w-full text-sm text-gray-500 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100 disabled:opacity-50"
                            />
                            <p className="mt-1 text-xs text-gray-500">JPG, PNG or WEBP · max 10 images · 5MB each · select again to add more</p>
                            {formik.values.images.length > 0 && (
                                <ul className="mt-2 space-y-1">
                                    {formik.values.images.map((file, index) => (
                                        <li
                                            key={`${file.name}-${file.lastModified}-${index}`}
                                            className="flex items-center justify-between gap-2 text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-1.5"
                                        >
                                            <span className="truncate">{file.name}</span>
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="shrink-0 text-red-600 hover:text-red-500 text-xs font-medium"
                                            >
                                                Remove
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Skills
                            </label>
                            {skillsLoading ? (
                                <p className="text-sm text-gray-500">Loading skills...</p>
                            ) : (
                                <>
                                    <div className="flex flex-wrap gap-2">
                                        {skillsList?.data?.skills.map((skill) => {
                                            const selected = formik.values.skills.includes(skill._id);
                                            return (
                                                <button
                                                    type="button"
                                                    key={skill._id}
                                                    onClick={() => toggleSkill(skill._id)}
                                                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                                                        selected
                                                            ? 'bg-indigo-600 text-white border-indigo-600'
                                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    {skill.skillName}
                                                </button>
                                            )
                                        })}
                                    </div>
                                    <Pagination response={skillsList} page={page} setFun={setPage} name="skills"/>
                                </>
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="github" className="block text-sm font-medium text-gray-700 mb-1">
                                    GitHub Link
                                </label>
                                <input
                                    id="github"
                                    name="github"
                                    type="text"
                                    value={formik.values.github}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                    placeholder="https://github.com/username/repo"
                                />
                            </div>

                            <div>
                                <label htmlFor="live" className="block text-sm font-medium text-gray-700 mb-1">
                                    Live Link
                                </label>
                                <input
                                    id="live"
                                    name="live"
                                    type="text"
                                    value={formik.values.live}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                    placeholder="https://myproject.com"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
                            <Link
                                to="/projects"
                                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                            >
                                {
                                    !edit ?
                                    <span>{isPending ? 'Adding...' : 'Add Project'}</span>
                                    :
                                    <span>{editPending ? 'Editing...' : 'Edit Project'}</span>
                                }
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddProject
