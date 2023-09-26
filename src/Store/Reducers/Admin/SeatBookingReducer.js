const initState = {
    seatBookingData: {},
    seatsList: [],
};

const HistoryReducer = (state = initState, action) => {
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
        default:
            return state;
    }
}

export default HistoryReducer;