import axios from 'axios'
axios.defaults.baseURL = "http://localhost:8000/api/"; // Local

let token = localStorage.getItem('token');
if(token){
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export default axios;