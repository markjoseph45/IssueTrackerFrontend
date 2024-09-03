import { Outlet, Navigate } from 'react-router-dom'
import { checkUser } from "./AuthUser";

const PrivateRoutes = () => {

    const homeRedirect = () => {
        if (checkUser()){
            if (checkUser().Group === 'BWN') {
                return <Navigate to="/user/meeting_room" />
            }
            return <Navigate to="/user/seat_booking" />
        }
        return <Outlet />
    }

    return homeRedirect();
}

export default PrivateRoutes