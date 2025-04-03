import { Outlet, Navigate } from 'react-router-dom'
import { checkUserRole } from "./AuthUser";

const AdminEARoute = () => {
    return (
        (checkUserRole([1, 3])) ? <Outlet /> : <Navigate to="/unathorized" />
    )
}

export default AdminEARoute