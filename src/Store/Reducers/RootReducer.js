import { combineReducers } from 'redux';
import SeatReducer from "./User/SeatReducer";
import SeatBookingReducer from "./Admin/SeatBookingReducer";
import SharedReducer from "./Shared/SharedReducer";

const appReducer = combineReducers({
    seats: SeatReducer,
    admin_seats: SeatBookingReducer,
    shared: SharedReducer
});

const RootReducer = (state, action) => {
    if (action.type === 'CLEAR') {
        state = undefined;
        localStorage.clear();
    }
    return appReducer(state, action)
}

export default RootReducer;