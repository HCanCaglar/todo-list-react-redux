import * as actionTypes from "./actionTypes";

export function enterTodo(todo) {
  return { type: actionTypes.ENTER_TODO, payload: todo };
}
export function addToList(todo) {
  return { type: actionTypes.ADD_TO_LIST, payload: todo };
}

export function removeTodo(todo) {
  return { type: actionTypes.REMOVE_TODO, payload: todo };
}

export function saveDetail(todo) {
  return { type: actionTypes.SAVE_DETAIL, payload: todo };
}
export function completeTodo(todo) {
  return { type: actionTypes.COMPLETED_TODOS, payload: todo };
}

export const markReminderNotified = (todoId, reminderIndex) => ({
  type: actionTypes.MARK_REMINDER_NOTIFIED,
  payload: { todoId, reminderIndex },
});
