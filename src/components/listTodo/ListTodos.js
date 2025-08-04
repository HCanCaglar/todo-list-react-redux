import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import * as getTodoActions from "../../redux/actions/getTodoActions";
import * as mainTodoActions from "../../redux/actions/mainTodoActions";
import alertify from "alertifyjs";
import { Input, Button } from "antd";

import { Link } from "react-router-dom";
function useReminderChecker(todos, markReminderNotified) {
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      todos.forEach((todo, todoIndex) => {
        if (!todo.reminders || !todo.reminderNotified) return;

        todo.reminders.forEach((reminderTimeISO, idx) => {
          if (!todo.reminderNotified[idx] && new Date(reminderTimeISO) <= now) {
            alertify.alert(
              "Reminder",
              `Reminder for "${todo.body}" at ${new Date(
                reminderTimeISO
              ).toLocaleString()}`
            );

            markReminderNotified(todo.id, idx);
          }
        });
      });
    }, 30 * 1000); // check every 30 seconds

    return () => clearInterval(interval);
  }, [todos, markReminderNotified]);
}
function ListTodo(props) {
  const hasIncompleteTodos = props.todos.some(
    (todo) => todo.completed === false
  );

  function groupTodosByDay(todos) {
    return todos.reduce((groups, todo) => {
      // Extract only the date part (YYYY-MM-DD)
      const day = new Date(todo.date).toISOString().slice(0, 10);
      if (!groups[day]) groups[day] = [];
      groups[day].push(todo);
      return groups;
    }, {});
  }
  const groupedTodos = groupTodosByDay(props.todos);
  const sortedDays = Object.keys(groupedTodos).sort();

  useEffect(() => {
    // allows redux to be updated with completedc todos when page is refreshed
    const todosFromLocalStorage =
      JSON.parse(localStorage.getItem("todos")) || [];
    props.actions.getTodoSuccess(todosFromLocalStorage); //triggers a Redux action,he matching case updates Redux state
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(props.todos));
  }, [props.todos]);

  function removeTodo(targetId) {
    props.actions.removeTodo({ id: targetId });
    const filteredTodos = props.todos.filter((t) => t.id !== targetId);
    localStorage.setItem("todos", JSON.stringify(filteredTodos));
  }

  function markCompleted(targetId) {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    const completedTodos = todos.map((todo) =>
      todo.id === targetId ? { ...todo, completed: true } : todo
    );
    props.actions.completeTodo({ id: targetId });
    localStorage.setItem("todos", JSON.stringify(completedTodos));
  }

  const [search, setSearch] = useState("");
  const filteredTodos = props.todos.filter((todo) =>
    todo.body.toLowerCase().includes(search.toLowerCase())
  );
  useReminderChecker(props.todos, props.actions.markReminderNotified);
  const filteredTodosByDay = sortedDays
    .map((day) => {
      const todosForDay = groupedTodos[day]
        .filter((todo) => !todo.completed)
        .filter((todo) =>
          todo.body.toLowerCase().includes(search.toLowerCase())
        );

      return { day, todos: todosForDay };
    })
    .filter((group) => group.todos.length > 0);
  if (!hasIncompleteTodos)
    return <div style={{ flex: 1, minWidth: 300 }}></div>;
  return (
    <div className="day-table">
      {hasIncompleteTodos && (
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search todos..."
          variant="filled"
          className="has-text"
        />
      )}

      {sortedDays.map((day) => {
        const todosForDay = groupedTodos[day]
          .filter((todo) => !todo.completed)
          .filter((todo) =>
            todo.body.toLowerCase().includes(search.toLowerCase())
          );

        if (todosForDay.length === 0) return null;

        return (
          <div
            className="list-todos"
            key={day}
            style={{ marginBottom: "2rem" }}
          >
            <h3 className="TH">
              {new Date(day).toLocaleDateString(undefined, {
                weekday: "long",
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </h3>

            <table>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Todo</th>
                  <th>Status</th>
                  <th>Remove</th>
                  <th>Complete</th>
                  <th>Due Time</th>
                </tr>
              </thead>
              <tbody>
                {todosForDay.map((todo) => (
                  <tr key={todo.id}>
                    <td>{todo.id}</td>
                    <td className="todo-body">
                      <Link className="link-todo" to={`/${todo.id}`}>
                        {todo.body}
                      </Link>
                    </td>
                    <td>{todo.completed ? "Completed" : "To be Done"}</td>
                    <td>
                      <Button
                        className="remove"
                        onClick={() => removeTodo(todo.id)}
                      >
                        X
                      </Button>
                    </td>
                    <td>
                      <Button
                        className="Done"
                        onClick={() => markCompleted(todo.id)}
                      >
                        Done
                      </Button>
                    </td>
                    <td>
                      {new Date(todo.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
function mapStateToProps(state) {
  //Give me the current value of a specific thing from Redux so I can render it
  return {
    todos: state.list,
  };
}

function mapDispatchToProps(dispatch) {
  //Let me trigger Redux logic (like a reducer) by calling an action, in your component you can just call props.actions.getTodoSuccess(data) instead of dispatch(getTodoSuccess(data))
  return {
    actions: {
      getTodoSuccess: bindActionCreators(
        getTodoActions.getTodoSuccess,
        dispatch
      ),
      removeTodo: bindActionCreators(mainTodoActions.removeTodo, dispatch),
      completeTodo: bindActionCreators(mainTodoActions.completeTodo, dispatch),
      markReminderNotified: bindActionCreators(
        mainTodoActions.markReminderNotified,
        dispatch
      ),
    },
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ListTodo);
