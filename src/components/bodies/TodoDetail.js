import React, { useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router";
import { Link } from "react-router-dom";
import * as mainTodoActions from "../../redux/actions/mainTodoActions";
import { bindActionCreators } from "redux";
import alertify from "alertifyjs";

function TodoDetail(props) {
  const { todoId } = useParams();
  const id = Number(todoId); // convert string to number

  const todos = props.todos;

  const todo = todos.find((t) => t.id === id);
  const [todoDetail, setTodoDetail] = useState(todo?.detail || "");

  function handleDetail(e) {
    setTodoDetail(e.target.value);
  }

  function handleSave() {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    const specificTodosDetail = todos.map((todo) =>
      todo.id === id ? { ...todo, detail: todoDetail } : todo
    );
    localStorage.setItem("todos", JSON.stringify(specificTodosDetail));
    props.actions.saveDetail(specificTodosDetail);

    alertify.success("Details have been saved");
  }

  if (!todo) {
    return <div>Todo not found</div>;
  }
  const formattedDate = new Date(todo.date).toLocaleString();
  const formattedReminders = (todo.reminders || []).map((reminder, index) =>
    new Date(reminder).toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  );

  return (
    <div className="todo-detail-wrapper">
      <h2>
        <strong>{todo.body}</strong>{" "}
      </h2>
      <ul>
        <li>ID: {todo.id}</li>
        <li>Status: {todo.completed ? "Completed" : "To be Done"}</li>
        <li>Due date: {formattedDate}</li>
        <li>
          Will you be reminded? :{" "}
          {formattedReminders.length > 0 ? formattedReminders[0] : "No "}
        </li>
        <li>
          Were you reminded?{" "}
          {todo.reminderNotified.some((notified) => notified) ? "Yes" : "No"}
        </li>
      </ul>

      <div>
        <textarea
          value={todoDetail}
          onChange={handleDetail}
          placeholder="Enter the details"
        ></textarea>
        <button onClick={handleSave}>Save</button>
      </div>

      <p></p>
      <footer>
        <Link to="/">Back to Home</Link>
      </footer>
    </div>
  );
}
const mapStateToProps = (state) => ({
  todos: state.list,
});

const mapDispatchToProps = (dispatch) => ({
  actions: bindActionCreators(mainTodoActions, dispatch),
});

export default connect(mapStateToProps, mapDispatchToProps)(TodoDetail);
