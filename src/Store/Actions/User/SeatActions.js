import axios from "../../../Utilities/HTTPClient/Axios";
import auth from "./../../../Utilities/Shared/Auth";
const guid = (auth) ? auth.GUID : 'rcontreras012';

export const _getOffices = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Seats/Avail`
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

export const _getSeatlocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `SeatsLocationFilter?officeLocation=${data}`,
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


export const _getSeatlocationsPagination = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Seats/Avail/LocationPagi?page=${data.pageNumber}`,
            data: {
                seatlocation: ''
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


export const _getSeatCode = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Seats/Avail/LocationList?seatlocation=${data}`,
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


export const _getSeatCodePagination = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Seats/Avail/Location?page=${data.page}&seatlocation=${data.seatlocation}`,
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


export const _saveSeatBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `Seats/Save/SeatBooking`,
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


export const _getFloatingNotif = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Booking/Overview/Alert?reqGUID=${guid}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _getBookingHistory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Booking/History/All?reqGUID=${guid}&searchDate=${data.searchDate}&searchType=${data.searchType}&page=${data.page}`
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


export const _login = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `/Booking/Users/Info?reqGUID=${data.guid}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _checkBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `/Seats/Avail/CheckBooking?reqGUID=${guid}&reqDate=${data.reqDate}&reqTimeIn=${data.reqTimeIn}&reqTimeOut=${data.reqTimeOut}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

