import axios from "../../../Utilities/HTTPClient/Axios";

// getSeatLocation
// check the URL
export const _getSeatlocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/seatStatus/getSeatLocation`,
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


export const _getSeats = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/seatStatus/getSeats`,
            data: {
                seat_location_id: data
            }
        })
            .then(res => {
                return dispatch({
                    type: 'ACTIVATION_SEATS',
                    payload: res.data
                })
                // console.log(res.data)
            
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _save = (data) => {
    return (dispatch, getState) => {
        console.log('save Data', {data})
        return axios({
            method: 'post',
            url: `/admin/seatStatus/save`,
            data: data
        })
            .then(res => {
                // return dispatch({
                //     type: 'ACTIVATION_SEATS',
                //     payload: res.data
                // })
                console.log(res.data)
                return res
            
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}



