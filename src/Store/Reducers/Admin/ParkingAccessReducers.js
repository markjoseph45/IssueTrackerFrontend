const initState = {
    searchEmployeeData: {},
    accessData: {}

}

const ParkingAccessReducers = (state = initState, action) => {
    switch(action.type) {
        case "SEARCH_DATA":
            return {
                ...state,
                searchEmployeeData: action.payload
            }
        case "ACCESS_DATA":
            return {
                ...state,
                accessData: action.payload
            }
        
            

        default: return state;
    }
}

export default ParkingAccessReducers;