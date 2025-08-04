import React, { Component } from "react";
import ListTodos from "../listTodo/ListTodos";
import EnterTodo from "../enterTodo/EnterTodo";
import CompletedTodos from "../completed/CompletedTodos";
export default class MainPage extends Component {
  render() {
    return (
      <div>
        <div>
          <EnterTodo />
        </div>
        <div className="row-container">
          <ListTodos />
          <CompletedTodos />
        </div>
      </div>
    );
  }
}
