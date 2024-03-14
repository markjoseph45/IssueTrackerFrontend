import axios from "../../../Utilities/HTTPClient/Axios";
import { UnthenticatedUser } from "./../../../Components/Security/AuthUser";

export const _getMeetingRooms = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/meeting/getMeetingRooms`,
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


export const _getMeetingRoomsPaginated = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/meeting/getMeetingRoomsPaginated`,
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

export const _saveMeetingRoom = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/user/meeting/saveMeetingRoom`,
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