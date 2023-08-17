const initState = {
    officeList: [],
    activeOffice: ''
};

const OfficesReducer = (state = initState, action) => {
    switch (action.type) {
        case "OFFICE_LIST":
            return {
                ...state,
                officeList: action.payload
            };
        case "ACTIVE_OFFICE":
            return {
                ...state,
                activeOffice: action.payload
            };
        default:
            return state;
    }
}

export default OfficesReducer;