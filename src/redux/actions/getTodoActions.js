import * as actionTypes from "./actionTypes";

export function getTodoSuccess(todos) {
  return { type: actionTypes.GET_TODO_SUCCESS, payload: todos };
}
