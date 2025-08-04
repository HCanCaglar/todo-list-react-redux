import * as actionTypes from "../actions/actionTypes";
import initialState from "./initialState";

export default function todoReducer(state = initialState.todo, action) {
  switch (action.type) {
    case actionTypes.ENTER_TODO:
      return action.payload;

    default:
      return state;
  }
}
