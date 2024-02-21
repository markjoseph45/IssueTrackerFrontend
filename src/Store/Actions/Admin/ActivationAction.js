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
        console.log('Saving Seat')
        return axios({
            method: 'post',
            url: `/admin/seatStatus/save`,
            data: data
        })
            .then(res => {
                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _getParkingLocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/parkingStatus/getParkingLocation`,
            data: {
                office_id: data
            }
        })
            .then(res => {
                // console.log(res)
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

export const _getParkings = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/parkingStatus/getParkingSlots`,
            data: {
                parkingLocationID: data
            }
        })
            .then(res => {
                console.log(res)
                return dispatch({
                    type: 'ACTIVATION_SEATS',
                    payload: res.data
                })
            
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _saveParking = (data) => {
    return (dispatch, getState) => {
        console.log('save Data', {data})
        return axios({
            method: 'post',
            url: `/admin/parkingStatus/save`,
            data: data
        })
            .then(res => {
                console.log(res.data)
                return res 
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _getMeetingRoomLocations = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/meetingStatus/getMeetingFloor`,
            data: {
                office_id: data
            }
        })
            .then(res => {
                // console.log(res)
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

export const _getMeetingRooms = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/meetingStatus/getMeetingRooms`,
            data: {
                meeting_floor_id: '1'
            }
        })
            .then(res => {
                console.log(res)
                return dispatch({
                    type: 'ACTIVATION_SEATS',
                    payload: res.data
                })
            
                
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _saveMeetingRoom = (data) => {
    return (dispatch, getState) => {
        console.log('save Data', {data})
        return axios({
            method: 'post',
            url: `/admin/parkingStatus/save`,
            data: data
        })
            .then(res => {
                console.log(res.data)
                return res 
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}