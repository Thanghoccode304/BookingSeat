import { combineReducers, legacy_createStore as createStore } from "redux";
import bookingReducer from "./bookingReducer";

const rootReducer = combineReducers({
  booking: bookingReducer,
});

const store = createStore(rootReducer);

export default store;
