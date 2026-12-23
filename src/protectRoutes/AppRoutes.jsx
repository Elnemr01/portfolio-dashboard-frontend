import Protected from './Protected'
import { Outlet } from 'react-router'
import Navbar from '@/components/navbar/Navbar'

const AppRoutes = () => {
    return (
        <Protected>
            <Navbar/>
            <Outlet/>
        </Protected>
    )
}

export default AppRoutes