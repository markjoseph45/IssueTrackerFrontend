import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";

// user/getOffice
export const _pwcLogin = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/entraIDLogin`,
            data: { code: data }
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

export const logOut = () => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/logout`,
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