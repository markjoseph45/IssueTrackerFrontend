const initState = {
    issuesList: [],
    categories: [],
};

const IssuesReducer = (state = initState, action) => {
    switch (action.type) {
        case "ISSUES_LIST":
            return {
                ...state,
                issuesList: action.payload
            };
        case "CATEGORIES":
            return {
                ...state,
                categories: action.payload
            };
        default:
            return state;
    }
}

export default IssuesReducer;