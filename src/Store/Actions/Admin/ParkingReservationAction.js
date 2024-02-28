import axios from "../../../Utilities/HTTPClient/Axios";

export const _getSearchUser = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/admin/parkingAccess/searchUser`,
            data: {searchKey : data}
        })
            .then(res => {
                return dispatch({
                    type: 'SEARCH_DATA',
                    payload: res.data
                })
                // console.log(res.data)
                // return res.data
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _save = (data) => {
    return (dispatch, getState) => {
        console.log(data)
        return axios({
            method: 'post',
            url: `admin/parkingAccess/save`,
            data: data
            
        })
            .then(res => {
                // return dispatch({
                //     type: 'OFFICE_LOCATION',
                //     payload: res.data
                // })
                console.log(res)

                return res
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}
