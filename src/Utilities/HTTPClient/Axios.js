import axios from 'axios'
// axios.defaults.baseURL = "http://hoteling.dtsgroup0.com/api/";
// axios.defaults.baseURL = "http://localhost:8000/api/"; // Local
// axios.defaults.baseURL = "https://hotelingph-API-stage.asia.pwcinternal.com/api/" // STAGE
axios.defaults.baseURL = "https://reservationmanagementsystem-api.ph.pwcinternal.com/api/" // PROD

let token = localStorage.getItem('token');
if(token){
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export default axios;