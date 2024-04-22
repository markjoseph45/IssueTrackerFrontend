import axios from 'axios'
// axios.defaults.baseURL = "http://hoteling.dtsgroup0.com/api/";
// axios.defaults.baseURL = "http://localhost:8000/api/";
axios.defaults.baseURL = "https://reservationmanagementsystem-api.ph.pwcinternal.com/api";

let token = localStorage.getItem('token');
if(token){
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export default axios;