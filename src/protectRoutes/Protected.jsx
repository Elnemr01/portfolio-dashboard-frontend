import { Navigate } from 'react-router'
import { AUTH_STORAGE_KEY, AUTH_STORAGE_VALUE } from '@/constants/constants'

const Protected = ({children}) => {

    if(localStorage.getItem(AUTH_STORAGE_KEY)!==AUTH_STORAGE_VALUE){
        return <Navigate to="/login" replace={true}/>
    }

    return (
        children
    )
}

export default Protected