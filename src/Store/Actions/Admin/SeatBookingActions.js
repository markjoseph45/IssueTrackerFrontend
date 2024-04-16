import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";

// getAllSeats
export const _getSeatCodes = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/booking/getAllSeats`,
            data: { ...data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

// getAllEmployees
export const _getAllEmployees = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/booking/getAllEmployees`
        })
            .then(res => {
                // comment start
                let emp = localStorage.getItem('emp');
                if (!emp){
                    localStorage.setItem('emp', JSON.stringify(res.data))
                }
                // comment end
                return dispatch({
                    type: 'ADDED_TEMP_EMP',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _searchEmployees = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/booking/searchEmployees`,
            data: {...data}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _adminGetBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/bookingHistory`,
            data: { ...data }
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
            })
    }
}

// admin/bookingHistory
export const _adminDownloadBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/downloadBookingHistory`,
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


// admin/saveBooking
export const _saveMultipleBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/booking/saveBooking`,
            data: data
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

// admin/bookingOverview
export const _bookingOverview = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/booking/bookingOverview`,
            data: { ...data }
        })
            .then(res => {
                res.data.forEach((item, i) => {
                    let showStatus = (i === 0) ? true : false;
                    item.show = showStatus;
                })
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}