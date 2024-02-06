import { Outlet, Navigate } from 'react-router-dom'
import { checkUser } from "./AuthUser";

const PrivateRoutes = () => {
    return (
        (checkUser()) ? <Navigate to="/user/seat_booking" /> : <Outlet />
    )
}

export default PrivateRoutes