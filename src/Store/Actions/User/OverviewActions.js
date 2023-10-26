import axios from "../../../Utilities/HTTPClient/Axios";
// import auth from "./../../../Utilities/Shared/Auth";
// const guid = (auth) ? auth.GUID : 'rcontreras012';


// bookingOverview
export const _bookingOverviewList = (params) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/Overview/NewBook?reqGUID=rcontreras012&reqDate=${data.reqDate}`
            url: params.url,
            data: { ...params.data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _bookingTimers = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Booking/Settings/Timers`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

// getUserInfo
export const _userInformation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/Users/Info?reqGUID=${guid}`
            url: `/user/getUserInfo`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


// bookingCancelation
export const _bookingCancellation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/Cancellation?bookingType=${data.bookingType}&transID=${data.transID}&reasonForCancel=${data.reasonForCancel}`
            url: `/user/bookingCancelation`,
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

// bookingAutoCancel
export const _bookingAutoCancellation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/AutoCancel?bookingType=${data.bookingType}&transID=${data.transID}&reasonForCancel=${data.reasonForCancel}`
            url: `/user/bookingAutoCancel`,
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


// markPresent
export const _markAsPresent = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/MarkPresent?bookingType=${data.bookingType}&transID=${data.transID}`
            url: `/user/markPresent`,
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

// leaving
export const _leavingOffice = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            // url: `Booking/EarlyOut?bookingType=${data.bookingType}&transID=${data.transID}`
            url: `/user/leaving`,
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


export const _getPosition = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `https://geocode.maps.co/reverse?lat=${data.lat}&lon=${data.lon}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}