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
        default:
            return state;
    }
}

export default HistoryReducer;