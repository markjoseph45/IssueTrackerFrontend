import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";

// user/getOffice
export const _getOffices = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/getOffice`,
            data: { ...data }
        })
            .then(res => {
                return dispatch({
                    type: 'OFFICE_LIST',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}

// getSeatLocation
export const _getSeatlocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/seats/getSeatLocation`,
            data: {
                officeLocation: data
            }
        })
            .then(res => {
                return dispatch({
                    type: 'OFFICE_LOCATION',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}

// getSeats
export const _getSeatCode = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/seats/getSeats`,
            data: { ...data }
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_CODE',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// paginatedSeats
export const _getSeatCodePagination = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/seats/paginatedSeats`,
            data: { ...data }
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_PAGINATION',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// saveBooking
export const _saveSeatBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/seats/saveBooking`,
            data: {
                ...data
            }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// user/floatingNotif
export const _getFloatingNotif = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/floatingNotif`,
            data: { ...data}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// user/bookingHistory
export const _userGetBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `user/bookingHistory`,
            data: {
                ...data
            }
        })
            .then(res => {
                dispatch({
                    type: 'HISTORY_LIST',
                    payload: res.data
                })
                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}

// user/bookingHistory
export const _userDownloadBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `user/downloadBookingHistory`,
            data: {
                ...data
            }
        })
            .then(res => {
                console.log(res)
                dispatch({
                    type: 'HISTORY_LISTDOWNLOAD',
                    payload: res.data
                })
                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// manuaLogin
export const _login = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/manuaLogin`,
            data: { email: data.guid }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })  
    }
}


