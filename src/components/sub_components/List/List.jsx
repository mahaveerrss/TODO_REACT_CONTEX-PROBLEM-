 
import "./List.css";

export default function List(prop) {
  const localProps =  [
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
    const todos = prop.arr || localProps.filter(todo => !todo.completed);



  return (
    <div className="sticky-container text-black">
      {todos.map((todo) => (
        <div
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
