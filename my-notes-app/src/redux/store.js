import { createStore, combineReducers } from "redux";
import noteReducer from "./reducers/notesReducer";

const rootReducer = combineReducers({
  notes: noteReducer,
});

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
);

export default store;
