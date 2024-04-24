

const initState = {
    seatBlockingData: {},
    repeatType: [],
    reserveTo: [],
    reserveOption: {},
    hasReserve: (false),
    seats: {},
    hasErrors: {}
}



const SeatBlockingReducer = (state = initState, action) => {
    switch(action.type) {
        case "SEAT_BLOCKING_DATA":
            return {
                ...state,
                seatBlockingData: action.payload
            }

        case "SEAT_BLOCKING_REPEATTYPE":
            return {
                ...state,
                repeatType: action.payload
            }
        case "SEAT_BLOCKING_RESERVEOPTION":
            return {
                ...state,
                reserveOption: action.payload
            }            

        case "SEAT_BLOCKING_RESERVETO":
            return {
                ...state,
                reserveTo: action.payload
            }

        case "SEAT_BLOCKING_SEATS":
            return {
                ...state,
                seats: action.payload
            }

        case "HAS_RESERVE":
            return {
                ...state,
                hasReserve: action.payload
            }
        case "HAS_ERRORS":
            return {
                ...state,
                hasErrors: action.payload
            }

        default: return state;
    }
}

export default SeatBlockingReducer;