import { Outlet, Navigate } from 'react-router-dom'
import { checkUser } from "./AuthUser";

const PrivateRoutes = () => {
    return (
        (checkUser()) ? <Outlet /> : <Navigate to="/" />
    )
}

export default PrivateRoutes