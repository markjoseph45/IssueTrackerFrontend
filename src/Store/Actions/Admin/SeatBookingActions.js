import axios from "../../../Utilities/HTTPClient/Axios";
import auth from "./../../../Utilities/Shared/Auth";

export const getSeatCodes = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Admin/Seat/CodeChecking?reqGUID=${auth.GUID}&reqDate=${data.reqDate}&reqTimeIn=${data.reqTimeIn}&reqTimeOut=${data.reqTimeOut}&seatLocation=${data.seatLocation}&page=${data.page}`
        })
            .then(res => {
                return dispatch({
                    type: 'ADMIN_SEAT_CODES',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const searchEmployee = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `https://jsonplaceholder.typicode.com/posts`
        })
            .then(res => {
                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}