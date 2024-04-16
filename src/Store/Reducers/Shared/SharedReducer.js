const initState = {
    modalStatus: false,
    historyList: {},
    historyListDownload: [],

    milestone_list: [
        {
            circle_display: 1,
            text: 'Request form',
            status: 'active',
        },
        {
            circle_display: 2,
            text: 'Booking confirmed',
            status: 'active',
        },
        {
            circle_display: 3,
            text: 'Completed',
            status: 'inactive',
        },
        // {
        //     circle_display: 'xmark',
        //     text: 'Cancelled',
        //     status: 'cancelled',
        // }
    ],

    officeList: [],
    activeOffice: {},

    markPresent: false,
    cancelBooking: false,

    activeMenu: ''

};

const SharedReducer = (state = initState, action) => {
    switch (action.type) {
        // History
        case "HISTORY_MODAL":
            return {
                ...state,
                modalStatus: action.payload
            };
        case "HISTORY_LIST":
            return {
                ...state,
                historyList: action.payload
            };
        case "HISTORY_LISTDOWNLOAD":
            return {
                ...state,
                historyListDownload: action.payload
            };

        // Milestones
        case "MILESTONE_LIST":
            return {
                ...state,
                milestone_list: action.payload
            };

        // Offices
        case "OFFICE_LIST":
            return {
                ...state,
                officeList: action.payload
            };
        case "ACTIVE_OFFICE":
            return {
                ...state,
                activeOffice: action.payload
            };

        case "ACTIVE_MENU":
            return {
                ...state,
                activeMenu: action.payload
            };

        // Seat Booking Overview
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

export default SharedReducer;