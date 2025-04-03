import React, { useEffect } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { checkUserRole, isAdmin } from "./AuthUser";
import { connect } from 'react-redux';



const AdminRoute = (props) => {

    useEffect(() => {
        props.ACTIVE_MENU('utilities')
    }, [])
    
    // return (
    //     (checkUserRole([1, 3])) ? <Outlet /> : <Navigate to="/admin/seat_booking" />
    // )
    return (
        (checkUserRole([1])) ? <Outlet /> : <Navigate to="/unathorized" />
    )
}

const mapDispatchToProps = (dispatch) => {
    return {
        ACTIVE_MENU: (data) => dispatch({
            type: "ACTIVE_MENU",
            payload: data
        }),
    }
}

export default connect(null, mapDispatchToProps)(AdminRoute)