const initState = {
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
    ]
}

const MilestoneReducer = (state = initState, action) => {
    switch (action.type) {
        case "MILESTONE_LIST":
            return {
                ...state,
                milestone_list: action.payload
            };
        default:
            return state;
    }
}

export default MilestoneReducer;
