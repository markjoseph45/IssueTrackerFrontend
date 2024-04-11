let user = JSON.parse(localStorage.getItem('user'));
let roles = [];
if (user) {
    roles = user.roles;
}

export const checkUserRole = (data) => {
    console.log(user)
    return data.some(role => {
        // console.log(roles.find(obj => obj.id === role))
        return roles.find(obj => obj.id === role);
    })
}


export const checkUser = (data) => {
    return user;
}


export const UnthenticatedUser = (error) => {
    if (error.response.data.errors.message === 'Unauthenticated') {
        window.location.href = '/unathorized'
    }
}