import { combineReducers } from 'redux';
import MilestoneReducer from "./MilestoneReducer";
import SeatBookingOverviewReducer from "./SeatBookingOverviewReducer";
import HistoryReducer from "./HistoryReducer";
import OfficesReducer from './OfficesReducer';
import SeatReducer from "./User/SeatReducer";

const appReducer = combineReducers({
    milestone: MilestoneReducer,
    seat_booking_overview: SeatBookingOverviewReducer,
    history: HistoryReducer,
    offices: OfficesReducer,
    seats: SeatReducer,
});

const RootReducer = (state, action) => {
    if (action.type === 'CLEAR') {
        state = undefined
    }
    return appReducer(state, action)
}


export default RootReducer;