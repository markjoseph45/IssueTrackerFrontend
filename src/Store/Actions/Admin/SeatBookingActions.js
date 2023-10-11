import axios from "../../../Utilities/HTTPClient/Axios";
import auth from "./../../../Utilities/Shared/Auth";
const guid = (auth) ? auth.GUID : 'rcontreras012';



export const _getSeatCodes = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Admin/Seat/CodeChecking?reqGUID=${guid}&reqDate=${data.reqDate}&reqTimeIn=${data.reqTimeIn}&reqTimeOut=${data.reqTimeOut}&seatLocation=${data.seatLocation}&page=${data.page}`
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _getAllEmployees = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `/Admin/User/InfoChecking`
        })
            .then(res => {
                // comment start
                let emp = localStorage.getItem('emp');
                if (!emp){
                    localStorage.setItem('emp', JSON.stringify(res.data))
                }
                // comment end
                return dispatch({
                    type: 'ADDED_TEMP_EMP',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _saveMultipleBooking = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/Admin/MultipleBooking/Save`,
            data: data
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _bookingOverview = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `/Admin/Overview/NewBook?adminGUID=${data.adminGUID}&reqDate=${data.reqDate}`,
        })
            .then(res => {
                res.data.forEach((item, i) => {
                    let showStatus = (i === 0) ? true : false;
                    item.show = showStatus;
                })
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}