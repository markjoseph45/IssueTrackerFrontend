import axios from "../../../Utilities/HTTPClient/Axios";

export const _getSeatLocation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/seatMonitoring/getSeatLocation`,
            data: { office_id: data}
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

export const _getMonitoring = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/seatMonitoring/getMonitoring`,
            data: data
        })
            .then(res => {
                console.log(res.data)
                if (res.data.passed && res.data.seats.length === 0 ) {
                    console.log('no item')
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.seats
                    })
                    return res
                } else {
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.seats
                    })
                    return res
                }
          
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


/* Meeting room monitoring */
export const _getMeetingRoomLocation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/meetingMonitoring/getMeetingRooms`,
            data: { office_id: 7}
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

export const _getMeetingRoomMonitoring = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/meetingMonitoring/getMonitoring`,
            data: data
        })
            .then(res => {
                console.log(res.data)
                if(res.data.passed && res.data.meetings.length === 0 ){
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.meetings
                    })
                    return res
                } else {
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.meetings
                    })
                    return res
                }

            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


/* Parking monitoring */
export const _getParkingSlot = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/parkingMonitoring/getParkingSlot`,
            data: { office_id: '6'}
        })
            .then(res => {
                console.log(res)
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

export const _getParkingMonitoring = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/parkingMonitoring/getMonitoring`,
            data: data
        })
            .then(res => {
                console.log(res.data)
                if(res.data.passed && res.data.parking.length === 0 ){
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.parking
                    })
                    return res
                } else {
                    dispatch({
                        type: 'MONITORING_TABLE_DATA',
                        payload: res.data.parking
                    })
                    return res
                }
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}