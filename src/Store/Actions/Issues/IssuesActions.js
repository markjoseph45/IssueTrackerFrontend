import axios from "../../../Utilities/HTTPClient/Axios";

// getAllIssues
export const _getIssues = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/getIssues`,
            data: {...data}
        })
            .then(res => {
                return dispatch({
                    type: 'ISSUES_LIST',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}



export const _getCategory = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/getCategory`,
        })
            .then(res => {
                return dispatch({
                    type: 'CATEGORIES',
                    payload: res.data
                })
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _storeIssue = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/storeIssue`,
            data: {...data}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _showIssue = (id) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/showIssue`,
            data: {id}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _editIssue = (id) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/editIssue`,
            data: {id}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}


export const _updateIssue = (data) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/updateIssue`,
            data: {...data}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}

export const _escalate = (id) => {
    return (dispatch, getState) => {
        return axios({
            method: 'post',
            url: `/escalate`,
            data: {id}
        })
            .then(res => {
                return res;
            })
            .catch(error => {
                console.log(`Error => ${error}`);
            })
    }
}