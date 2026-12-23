import { NavLink } from 'react-router-dom'

const links = [
    { path: '/projects', label: 'Projects' },
    { path: '/add-project', label: 'Add Project' },
    { path: '/experiences', label: 'Experiences' },
    { path: '/add-experience', label: 'Add Experience' },
    { path: '/skills', label: 'Skills' },
    { path: '/add-skill', label: 'Add Skill' },
]

const Navbar = () => {
    return (
        <nav className="bg-white shadow sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center gap-1 overflow-x-auto">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `mr-4 text-sm font-bold whitespace-nowrap ${
                            isActive ? 'text-indigo-700' : 'text-indigo-600 hover:text-indigo-500'
                        }`
                    }
                >
                    Dashboard
                </NavLink>

                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                                isActive
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                            }`
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}

export default Navbar
