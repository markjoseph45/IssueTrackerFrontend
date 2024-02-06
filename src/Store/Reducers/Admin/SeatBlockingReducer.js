

const initState = {
    seatBlockingData: {},
    repeatType: [],
    reserveTo: [],
    reserveOption: {},
    seats: {}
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

        case "SEAT_BLOCKING_REPEATVALUE":
            return {
                ...state,
                seatBlockingData: action.payload
            }
        
        default: return state;
    }
}

export default SeatBlockingReducer;