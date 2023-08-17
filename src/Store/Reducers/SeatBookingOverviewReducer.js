const initState = {
    markPresent: false,
    cancelBooking: false,
};

const SeatBookingOverviewReducer = (state = initState, action) => {
    switch (action.type) {
        case "MARK_PRESENT":
            return {
                ...state,
                markPresent: action.payload
            };
        case "CANCEL_BOOKING":
            return {
                ...state,
                cancelBooking: action.payload
            };
        default:
            return state;
    }
}

export default SeatBookingOverviewReducer;