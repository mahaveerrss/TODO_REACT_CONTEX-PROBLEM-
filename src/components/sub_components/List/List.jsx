 
import { useEffect } from "react";
import { useGlobalContext } from "../../../context/context";
import "./List.css";
 

export default function List({arr}) {
 
 
  const SampleData = [
    {
      id: 1, 
      title: "Sample Todo 1",
      description: "This is a sample todo item.",
      completed: false
    },
    {
      id: 2,
      title: "Sample Todo 2", 
      description: "This is another sample todo item.",
      completed: true
    },
    {
      id: 3,
      title: "Sample Todo 3",
      description: "This is yet another sample todo item.",
      completed: false
    }

  ];

    const todos = arr ||  SampleData;

    
    
   
  return (
    <div className="sticky-container text-black">
      {todos.map((todo) => (
        <div
          id={todo.id}
          key={todo.id}
          className={`sticky-note   ${todo.completed ? "done" : ""}`}
        >
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <div className={`status ${todo.completed ? "!text-green-400 !bg-black" : "!text-white !bg-gray-600"}`}>
            {todo.completed ? "✔ Completed" : "⏳ Pending"}
          </div>
        </div>
      ))}
    </div>
  );
}
