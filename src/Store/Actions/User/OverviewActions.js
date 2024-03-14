import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";


// bookingOverview
export const _bookingOverviewList = (params) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: params.url,
            data: { ...params.data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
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
                UnthenticatedUser(error);
            })
    }
}

// getUserInfo
export const _userInformation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/getUserInfo`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// bookingCancelation
export const _bookingCancellation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/bookingCancelation`,
            data: { ...data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}

// bookingAutoCancel
export const _bookingAutoCancellation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/bookingAutoCancel`,
            data: { ...data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


// markPresent
export const _markAsPresent = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/markPresent`,
            data: { ...data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}

// leaving
export const _leavingOffice = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/leaving`,
            data: { ...data }
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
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