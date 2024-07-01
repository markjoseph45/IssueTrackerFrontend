const initState = {
    seatData: {},
    seatLocationList: [],
    seatCodeList: [],
    paginationData: {},
    cancelData: {
        bookingType: '',
        transID: '',
        reasonForCancel: ''
    },
    markPresentData: {
        bookingType: '',
        transID: '',
    },
    timeDetails: {
        label: 'in',
        date: new Date(),
        location: ''
    },
    parkingSeatData: {
        // parkingID: '59',
        // parkingLocationID: '2',
        // reqDate: '2024-06-14',
        // reqOffice: 'Makati',
        // reqTimeIn: '03:00 AM',
        // reqTimeOut: '04:00 AM',
    }
};

const HistoryReducer = (state = initState, action) => {
    switch (action.type) {
        case "SEAT_DATA":
            return {
                ...state,
                seatData: action.payload
            };
        case "OFFICE_LOCATION":
            return {
                ...state,
                seatLocationList: action.payload
            };
        case "SEAT_CODE":
            return {
                ...state,
                seatCodeList: action.payload
            };
        case "SEAT_PAGINATION":
            return {
                ...state,
                paginationData: action.payload
            };
        case "CANCEL_DATA":
            return {
                ...state,
                cancelData: action.payload
            };
        case "MARK_PRESENT_DATA":
            return {
                ...state,
                markPresentData: action.payload
            };
        case "TIME_DETAILS":
            return {
                ...state,
                timeDetails: action.payload
            };
        case "PARKING_SEAT_DATA":
            return {
                ...state,
                parkingSeatData: action.payload
            };
        default:
            return state;
    }
}

export default HistoryReducer;