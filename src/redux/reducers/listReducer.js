import * as actionTypes from "../actions/actionTypes";
import initialState from "./initialState";

export default function listReducer(state = initialState.todos, action) {
  switch (action.type) {
    case actionTypes.ADD_TO_LIST:
      return [...state, action.payload];
    case actionTypes.GET_TODO_SUCCESS:
      return action.payload; // replace with full list from localStorage
    case actionTypes.REMOVE_TODO:
      return state.filter((todo) => todo.id !== action.payload.id);
    case actionTypes.SAVE_DETAIL:
      return action.payload;
    case actionTypes.COMPLETED_TODOS:
      return state.map((todo) =>
        todo.id === action.payload.id ? { ...todo, completed: true } : todo
      );
    case actionTypes.MARK_REMINDER_NOTIFIED:
      return state.map((todo) => {
        if (todo.id !== action.payload.todoId) return todo;

        const newReminderNotified = [...todo.reminderNotified];
        newReminderNotified[action.payload.reminderIndex] = true;

        return {
          ...todo,
          reminderNotified: newReminderNotified,
        };
      });

    default:
      return state;
  }
}
