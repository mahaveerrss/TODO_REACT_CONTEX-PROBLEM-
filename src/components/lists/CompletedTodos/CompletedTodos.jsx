import React from 'react'
 
import List from '../../sub_components/List/List';

function CompletedTodos() {
   const todos = [
  {
    id: 1,
    title: "Buy groceries",
    description: "Milk, eggs, bread, fruits.",
    completed: false
  },
  {
    id: 2,
    title: "Finish React project",
    description: "Complete UI components and integrate API.",
    completed: true
  },
  {
    id: 3,
    title: "Call mom",
    description: "Check in and talk about weekend plans.",
    completed: false
  },
  {
    id: 4,
    title: "Workout",
    description: "45 mins cardio + strength training.",
    completed: true
  },
  
];
const completedTodos = todos.filter(todo => todo.completed);
  return (
    <div>

      <List arr={completedTodos} />
    </div>
  )
}

export default CompletedTodos
