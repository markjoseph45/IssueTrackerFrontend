import axios from "../../../Utilities/HTTPClient/Axios";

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
            })
    }
}


// Not in use
// export const _getSeatlocationsPagination = (data) => {
//     return (dispatch, getState) => {
//         return axios({
//             method: 'get',
//             url: `Seats/Avail/LocationPagi?page=${data.pageNumber}`,
//             data: {
//                 seatlocation: ''
//             }
//         })
//             .then(res => {
//                 return dispatch({
//                     type: 'OFFICE_LOCATION',
//                     payload: res.data
//                 })
//             })
//             .catch(error => {
//                 console.log(`Error => ${error}`);
//             })
//     }
// }


// getSeats
export const _getSeatCode = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/seats/getSeats`,
            data: { seatlocation: data }
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_CODE',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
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
            })
    }
}


// user/bookingHistory
export const _getBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `user/bookingHistory`,
            data: {
                ...data
            }
        })
            .then(res => {
                return dispatch({
                    type: 'HISTORY_LIST',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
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


