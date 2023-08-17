const initState = {
    modalStatus: false,
};

const HistoryReducer = (state = initState, action) => {
    switch (action.type) {
        case "HISTORY_MODAL":
            return {
                ...state,
                modalStatus: action.payload
            };
        default:
            return state;
    }
}

export default HistoryReducer;