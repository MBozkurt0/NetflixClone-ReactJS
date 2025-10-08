import { applyMiddleware, combineReducers, createStore } from "redux";
import watchListREducer from "./reducers/watchListREducer";
import { thunk } from "redux-thunk";

const rootReducers = combineReducers({ watchListREducer });
const store = createStore(rootReducers, applyMiddleware(thunk));

export default store;
