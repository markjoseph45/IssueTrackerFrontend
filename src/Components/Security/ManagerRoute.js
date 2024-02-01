import { Outlet, Navigate } from 'react-router-dom'
import { checkUserRole } from "./AuthUser";

const ManagerRoute = () => {
    return (
        (checkUserRole([1, 4])) ? <Outlet /> : <Navigate to="/user/seat_booking" />
    )
}

export default ManagerRoute