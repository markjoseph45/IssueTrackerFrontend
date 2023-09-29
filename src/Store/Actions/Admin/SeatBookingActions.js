import axios from "../../../Utilities/HTTPClient/Axios";
import auth from "./../../../Utilities/Shared/Auth";
const guid = (auth) ? auth.GUID : 'rcontreras012';



export const getSeatCodes = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `Admin/Seat/CodeChecking?reqGUID=${guid}&reqDate=${data.reqDate}&reqTimeIn=${data.reqTimeIn}&reqTimeOut=${data.reqTimeOut}&seatLocation=${data.seatLocation}&page=${data.page}`
        })
            .then(res => {
                let addedEmp = [];
                if (Object.keys(res.data).length){
                    if (res.data.data.length){
                        res.data.data.forEach(obj => {
                            obj.EmpCode = null;
                            obj.EmpType = null;
                        })
                        addedEmp = res.data.data.filter(obj => obj.EmpName !== null);
                    }
                }
                if (addedEmp){
                    dispatch({
                        type: 'ADDED_EMP',
                        payload: addedEmp
                    })
                }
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


export const _getAllEmployees = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'get',
            url: `/Admin/User/InfoChecking`
        })
            .then(res => {
                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}