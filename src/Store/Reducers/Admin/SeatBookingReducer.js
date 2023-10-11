const initState = {
    seatBookingData: {},
    // seatsList: [],
    tempEmp: [],
};

const SeatBookingReducer = (state = initState, action) => {
    switch (action.type) {
        case "SEAT_BOOKING_DATA":
            return {
                ...state,
                seatBookingData: action.payload
            }; 
        // case "ADMIN_SEAT_CODES":
        //     return {
        //         ...state,
        //         seatsList: action.payload
        //     };
        case "ADDED_TEMP_EMP":
            return {
                ...state,
                tempEmp: action.payload
            };
        default:
            return state;
    }
}

export default SeatBookingReducer;