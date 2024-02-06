import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import RootReducer from "./Store/Reducers/RootReducer";


const store = createStore(
    RootReducer,
    compose(
        applyMiddleware(thunk),
    )
);
console.log(store.getState())
store.subscribe(() => console.log("Updated stated ", store.getState()))
export default store;
