import { combineReducers } from "redux";
import todoReducer from "./todoReducer";
import listReducer from "./listReducer";

const rootReducer = combineReducers({
  todoReducer,
  list: listReducer,
});
export default rootReducer;
