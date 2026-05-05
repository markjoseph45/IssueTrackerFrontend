import { combineReducers } from 'redux';
import IssuesReducer from './Issues/IssuesReducer';

const appReducer = combineReducers({
    issues: IssuesReducer
});

const RootReducer = (state, action) => {
    if (action.type === 'CLEAR') {
        state = undefined;
        localStorage.clear();
    }
    return appReducer(state, action)
}

export default RootReducer;