let user = JSON.parse(localStorage.getItem('user'));
let roles = [];
if (user) {
    roles = user.roles;
}

export const checkUserRole = (data) => {
    return data.some(role => {
        return roles.find(obj => obj.id === role);
    })
}


export const checkUser = () => {
    return user;
}


export const UnthenticatedUser = (error) => {
    if (error.response.data.message === 'Unauthenticated') {
        window.location.href = '/unathorized'
    }
}


export const LnEAdmins = () => {
    return ['MENAL10', 'ATAVO20', '101375757'];
}

export const isAdmin = () => {
    return roles.some(role => role.id === 1 || role.name.toLowerCase() === 'admin');
};