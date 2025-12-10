 
import { useState } from "react";
import "./List.css";
import TodoInput from "../TodoInput/TodoInput";
 

export default function List({arr,setSorted,delTodo,setIsEditWindowOn}) {

  const tagStyles = {
  Work: "bg-blue-200 text-blue-900 rounded-full px-3 py-1 border-1 border-gray-400",
  Urgent: "bg-red-200 text-red-900 rounded-full px-3 py-1 border-1 border-gray-400",
  Personal: "bg-green-200 text-green-900 rounded-full px-3 py-1 border-1 border-gray-400",
  Learning: "bg-orange-300 text-yellow-900 rounded-full px-3 py-1 border-1 border-gray-400",
  Others: "bg-gray-300 text-gray-900 rounded-full px-3 py-1 border-1 border-gray-400",
};
 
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

    let todos = arr ||  SampleData;

    function deleteTodo(index){
      delTodo(index);
     
      setSorted((prev)=> {
        return prev.filter((val,ind)=> ind != index)
      })
    }

    function editCurrentTodo(index){
      setIsEditWindowOn(true)

    }

    
    
  
    if(todos.length > 0){
      return (<div className="sticky-container !overflow-auto text-black">
       
      {todos.map((todo,index) => (
        <div
          id={todo.id}
          key={todo.id}
          className={`sticky-note relative  ${todo.completed ? "done" : ""}`}
        >
            <button onClick={()=>{deleteTodo(index)}} className="status !text-white !bg-red-600  !text-xs !rounded-tr-[6px] m-0 !rounded-full cursor-pointer absolute right-0  top-0 hover:!bg-red-700 font-bold   ">x</button>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <div className={`status ${todo.isComplete ? "!text-green-400 !bg-black" : "!text-white !bg-gray-600"}`}>
            {todo.isComplete ? "✔ Completed" : "⏳ Pending"}
          </div>
           <button onClick={()=>{editCurrentTodo(index)}} className="text-black ml-2 !rounded-md !bg-gray-200 hover:!bg-gray-300 font-bold ">🖊️</button>
          <span className={`${tagStyles[todo.tag]} absolute bottom-0 right-1 m-1`}>{todo.tag }</span>
        </div>
      ))}
    </div>)
    }
    return (
      <h1 className="flex justify-center items-center">No Todos.</h1>
    )
}
