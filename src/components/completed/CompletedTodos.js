import React, { Component } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router";
import * as mainTodoActions from "../../redux/actions/mainTodoActions";
import { bindActionCreators } from "redux";
import { Link } from "react-router-dom";
import { Button } from "antd";

class CompletedTodos extends Component {
  removeTodo = (targetId) => {
    this.props.actions.removeTodo({ id: targetId });
    const filteredTodos = this.props.todos.filter((t) => t.id !== targetId);
    localStorage.setItem("todos", JSON.stringify(filteredTodos));
  };
  render() {
    const completedList = this.props.todos.filter(
      (todo) => todo.completed === true
    );
    if (completedList && completedList.length > 0) {
      return (
        <div className="completed-todos">
          <h3 className="TH">Completed Todos</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Todo</th>
                <th>Status</th>
                <th>Remove</th>

                <th />
              </tr>
            </thead>
            <tbody>
              {completedList.map((todo) => (
                <tr key={todo.id}>
                  <th scope="row">{todo.id}</th>
                  <td className="todo-body">
                    <Link className="link-todo" to={`/${todo.id}`}>
                      {todo.body}
                    </Link>
                  </td>
                  <td>{todo.completed ? "true" : "false"}</td>
                  <td>
                    <Button
                      className="remove"
                      onClick={() => this.removeTodo(todo.id)}
                    >
                      X
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

function mapStateToProps(state) {
  return { todos: state.list };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: {
      completeTodo: bindActionCreators(mainTodoActions.completeTodo, dispatch),
      removeTodo: bindActionCreators(mainTodoActions.removeTodo, dispatch),
    },
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(CompletedTodos);
