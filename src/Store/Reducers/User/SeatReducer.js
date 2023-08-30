const initState = {
    seatData: {
        reqEmail: 'ronald.reyuez.contreras@pwc.com',
        reqGUID: 'rcontreras012',
        reqOffice: '',
        reqDate: '',
        reqTimeIn: '',
        reqTimeOut: '',
        reqSeatLocation: '',
        seatID: ''
    },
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
        default:
            return state;
    }
}

export default HistoryReducer;