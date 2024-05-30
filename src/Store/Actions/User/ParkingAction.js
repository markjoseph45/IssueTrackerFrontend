import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";

export const _getParkingLocation = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/getParkingLocation`,
            data: { ...data }
        })
            .then(res => {
                console.log('getParkingLocation', res.data)
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


export const _getParkingSlots = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/getParkingSlots`,
            data: { ...data }
        })
            .then(res => {
                console.log('getParkingSlots', res.data)
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
                UnthenticatedUser(error);
            })
    }
}


export const _getParkingSlotsPaginate = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/getParkingSlotsPaginate`,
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


export const _saveParking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/saveParking`,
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


export const _storeParking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/storeParking`,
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


export const _validateParking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/validateParking`,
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


export const _saveParkingAndSeats = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/saveParkingAndSeats`,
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


export const _noSeatBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/parking/noSeatBooking`,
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


