const initState = {
    activationData: {},
    toActivate: {},

}

const ActivationReducers = (state = initState, action) => {
    switch(action.type) {
        case "ACTIVATION_SEATS":
            return {
                ...state,
                activationData: action.payload
            }
        case "ACTIVATION_TOACTIVATE":
            return {
                ...state,
                toActivate: action.payload
            }

        default: return state;
    }
}

export default ActivationReducers;