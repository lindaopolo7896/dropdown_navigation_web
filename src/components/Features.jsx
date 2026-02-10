import React from "react";
import TodoIcon from "../assets/images/icon-todo.svg";
import CalendarIcon from "../assets/images/icon-calendar.svg";
import ReminderIcon from "../assets/images/icon-reminders.svg";
import PlanIcon from "../assets/images/icon-planning.svg";

function Features() {
  return (
    <div className="features">
      <ul className="items">
        <li>
          <img src={TodoIcon} alt="todo icon" />
          Todo List
        </li>
        <li>
          <img src={CalendarIcon} alt="calendar icon" />
          Calendar
        </li>
        <li>
          <img src={ReminderIcon} alt="reminder icon" />
          Reminders
        </li>
        <li>
          <img src={PlanIcon} alt="todo icon" />
          Planning
        </li>
      </ul>
    </div>
  );
}

export default Features;
