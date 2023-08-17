import axios from "../../../Utilities/HTTPClient/Axios";

export const getOffices = (data) => {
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

export const getSeatlocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `SeatsLocation`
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


export const getSeatCode = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Seats/Avail/Location?seatlocation=${data}`,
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


export const saveSeatBooking = (data) => {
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
