const initState = {
    seatBookingData: {},
    seatsList: [],
    addedEmp: [],
};

const SeatBookingReducer = (state = initState, action) => {
    switch (action.type) {
        case "SEAT_BOOKING_DATA":
            return {
                ...state,
                seatBookingData: action.payload
            }; 
        case "ADMIN_SEAT_CODES":
            return {
                ...state,
                seatsList: action.payload
            };
        case "ADDED_EMP":
            return {
                ...state,
                addedEmp: action.payload
            };
        default:
            return state;
    }
}

export default SeatBookingReducer;