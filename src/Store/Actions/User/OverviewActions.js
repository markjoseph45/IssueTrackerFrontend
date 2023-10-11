import axios from "../../../Utilities/HTTPClient/Axios";
import auth from "./../../../Utilities/Shared/Auth";
const guid = (auth) ? auth.GUID : 'rcontreras012';


export const _bookingOverviewList = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            // url: `Booking/Overview/NewBook?reqGUID=rcontreras012&reqDate=${data.reqDate}`
            url: data.url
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

export const _userInformation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Booking/Users/Info?reqGUID=${guid}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _bookingCancellation = (data) => {
    console.log({data})
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `Booking/Cancellation?bookingType=${data.bookingType}&transID=${data.transID}&reasonForCancel=${data.reasonForCancel}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _bookingAutoCancellation = (data) => {
    console.log({ data })
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `Booking/AutoCancel?bookingType=${data.bookingType}&transID=${data.transID}&reasonForCancel=${data.reasonForCancel}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _markAsPresent = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `Booking/MarkPresent?bookingType=${data.bookingType}&transID=${data.transID}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _leavingOffice = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `Booking/EarlyOut?bookingType=${data.bookingType}&transID=${data.transID}`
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