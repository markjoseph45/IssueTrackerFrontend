let auth = localStorage.getItem('user');
if (auth) {
    auth = JSON.parse(auth)
}
export default auth;