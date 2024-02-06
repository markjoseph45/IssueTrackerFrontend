import axios from "../../../Utilities/HTTPClient/Axios";

// getSeatLocation
export const _getSeatlocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/getSeatLocation`,
            data: {
                office_id: data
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

export const _getRepeatType = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/repeatType`,
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_BLOCKING_REPEATTYPE',
                    payload: res.data
                })
                
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _getReserveOption = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/reserveToOptions`,
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_BLOCKING_RESERVEOPTION',
                    payload: res.data
                })
                
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _getReserveTo = (data) => {
    
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/getReserveTo`,
            data: {...data}
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_BLOCKING_RESERVETO',
                    payload: res.data
                })
                
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _getAvailableSeats = (data) => {
    
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/getSeats`,
            data: {...data}
        })
            .then(res => {
                return dispatch({
                    type: 'SEAT_BLOCKING_SEATS',
                    payload: res.data
                })
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _saveBlocking = (data) => {
    
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/saveBlocking`,
            data: {...data}
        })
            .then(res => {
                // return dispatch({
                //     type: 'SEAT_BLOCKING_SEATS',
                //     payload: res.data
                // })
                console.log("Save success", res.data)
                return res
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

// admin/bookingOverview
export const _blockingOverview = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/overview`,
            data: { ...data }
        })
            .then(res => {
                // res.data.forEach((item, i) => {
                //     let showStatus = (i === 0) ? true : false;
                //     item.show = showStatus;
                // })
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

// admin/bookingOverview
export const _cancelBlocking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/blocking/cancelBlocking`,
            data: { ...data }
        })
            .then(res => {
                // res.data.forEach((item, i) => {
                //     let showStatus = (i === 0) ? true : false;
                //     item.show = showStatus;
                // })
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

