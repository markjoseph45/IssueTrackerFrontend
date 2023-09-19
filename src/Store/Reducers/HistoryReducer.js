const initState = {
    modalStatus: false,
    historyList: {}
};

const HistoryReducer = (state = initState, action) => {
    switch (action.type) {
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
        default:
            return state;
    }
}

export default HistoryReducer;