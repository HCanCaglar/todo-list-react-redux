import React, { useRef, useState, useEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import alertify from "alertifyjs";
import * as mainTodoActions from "../../redux/actions/mainTodoActions";
import { setHours, setMinutes } from "date-fns";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Input, Select, DatePicker } from "antd";

const REMINDER_OPTIONS = [
  { label: "1 day before", value: "1day" },
  { label: "9 AM on due date", value: "9am" },
  { label: "1 hour before", value: "1hour" },
  { label: "10 minutes before", value: "10min" },
];

function calculateReminderTimes(dueDate, selectedOptions) {
  const reminders = [];
  const nativeDueDate = dueDate.toDate ? dueDate.toDate() : dueDate;

  selectedOptions.forEach((option) => {
    switch (option) {
      case "1day":
        reminders.push(new Date(nativeDueDate.getTime() - 24 * 60 * 60 * 1000));
        break;
      case "9am": {
        const reminder9am = new Date(nativeDueDate);
        reminder9am.setHours(9, 0, 0, 0);
        reminders.push(reminder9am);
        break;
      }
      case "1hour":
        reminders.push(new Date(nativeDueDate.getTime() - 60 * 60 * 1000));
        break;
      case "10min":
        reminders.push(new Date(nativeDueDate.getTime() - 10 * 60 * 1000));
        break;
      default:
        break;
    }
  });

  // Remove past reminders (optional)
  const now = new Date();
  return reminders.filter((date) => date > now);
}

function EnterTodo(props) {
  const [todoInput, setTodoInput] = useState("");
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const [selectedDateTime, setSelectedDateTime] = useState(null);
  const [selectedReminders, setSelectedReminders] = useState([]);

  const iRef = useRef(1);

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    const maxId =
      todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) : 0;
    iRef.current = maxId + 1;
  }, [todos]);

  function handleInputChange(e) {
    setTodoInput(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (todoInput.trim() == "") {
      alertify.error("Please enter a Todo");
      return;
    }

    if (selectedDateTime === null) {
      alertify.error("Please select a due date");
      return;
    }

    const now = new Date();

    if (selectedDateTime < now) {
      alertify.error("Please select a valid date");
      return;
    }
    console.log("selectedDateTime is:", selectedDateTime);
    console.log("Type:", typeof selectedDateTime); // Should say "object"
    console.log("Is Date:", selectedDateTime instanceof Date); // Should be true

    const reminders = calculateReminderTimes(
      selectedDateTime,
      selectedReminders
    );

    const newTodo = {
      id: iRef.current,
      body: todoInput,
      detail: "",
      completed: false,
      date: selectedDateTime.toISOString(),
      reminders: reminders.map((date) => date.toISOString()),
      reminderNotified: reminders.map(() => false),
    };

    const alreadyExists = todos.some(
      (todo) =>
        todo.body.trim().toLowerCase() === newTodo.body.trim().toLowerCase()
    );

    if (alreadyExists) {
      alertify.error("Please enter a different Todo");
      return;
    }

    if (selectedReminders.length === 0) {
      alertify.warning(`No reminder set for: ${newTodo.body}`);
    }

    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    props.actions.addToList(newTodo);
    setTodoInput("");
    setSelectedDateTime(null);
    iRef.current += 1;
    alertify.success(`${newTodo.body} has been successfully added`);
  }

  return (
    <div className="todo-form">
      <div className="row-label">
        <label htmlFor="todoBody">Enter Todo:</label>
      </div>

      <div className="row-inputs">
        <Input
          variant="filled"
          type="text"
          id="todoBody"
          name="todoBody"
          required
          onChange={handleInputChange}
          value={todoInput}
          className="has-text"
        />

        <Button className="submit-btn" variant="solid" onClick={handleSubmit}>
          Submit
        </Button>

        <DatePicker
          value={selectedDateTime}
          onChange={(date) => setSelectedDateTime(date)}
          showTime
          format="MMMM d, yyyy h:mm aa"
          style={{ minWidth: 112 }}
        />
        <Select
          placeholder="Set reminder"
          mode="multiple"
          options={REMINDER_OPTIONS}
          value={selectedReminders}
          onChange={(values) => setSelectedReminders(values)}
          style={{ minWidth: 145 }} // optional to make it more visible
        />
      </div>
    </div>
  );
}
function mapStateToProps(state) {
  return {
    todoBody: state.todoReducer,
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: {
      enterTodo: bindActionCreators(mainTodoActions.enterTodo, dispatch),
      addToList: bindActionCreators(mainTodoActions.addToList, dispatch),
    },
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(EnterTodo);
