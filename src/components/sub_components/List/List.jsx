 
import "./List.css";
 

export default function List({arr,setSorted,delTodo}) {
 
 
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

    
    
  
    if(todos.length > 0){
      return (<div className="sticky-container text-black">
      {todos.map((todo,index) => (
        <div
          id={todo.id}
          key={todo.id}
          className={`sticky-note   ${todo.completed ? "done" : ""}`}
        >
          <button onClick={()=>{deleteTodo(index)}} className="text-black hover:text-gray-700 font-bold absolute right-0 pr-1.5 top-0">x</button>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <div className={`status ${todo.completed ? "!text-green-400 !bg-black" : "!text-white !bg-gray-600"}`}>
            {todo.completed ? "✔ Completed" : "⏳ Pending"}
          </div>
        </div>
      ))}
    </div>)
    }
    return (
      <h1 className="flex justify-center items-center">No Todos.</h1>
    )
}
