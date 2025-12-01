import { useState } from "react";
import "./TodoInput.css";
import { useGlobalContext } from "../../../context/context";
import themeFn from "../../../hooks/theme";

export default function TodoInput({ onAdd }) {
  const isDarkMode = useGlobalContext().theme.value;

  const theme = themeFn(isDarkMode);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim().length > 0 || description.trim().length > 0 ){
   
     
      onAdd({
      id:  Date.now(),
      title,
      description,
      tag,
      isComplete: false
    });
      
    }
   
  

    setTitle("");
    setDescription("");
    setTag("");
  };

  return (
    <form
      className="todo-input-box   h-full w-full   items-center"
      onSubmit={handleSubmit}
    >
      <h2>Create Todo</h2>

      <div className="field">
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter todo title..."
          className={`${
            isDarkMode
              ? "!bg-gray-700 !text-gray-200 focus:!outline"
              : "focus:!outline !outline-black !bg-gray-400 !text-black !border-gray-400"
          } `}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Description</label>
        <textarea
          placeholder="Write details..."
          className={`${
            isDarkMode
              ? "!bg-gray-700 !text-gray-200 focus:!outline"
              : "focus:!outline !outline-black !bg-gray-400 !text-black !border-gray-400"
          } `}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>

      <div className="field">
        <label>Tag</label>
        <select
         className={`${isDarkMode ? "!bg-gray-700 !text-gray-200 focus:!outline"  :  "focus:!outline !outline-black !bg-gray-400 !text-black !border-gray-400"} `} 
         value={tag} onChange={(e) => setTag(e.target.value)}>
          
          <option defaultChecked value="Work">Work</option>
          <option value="Urgent">Urgent</option>
          <option value="Personal">Personal</option>
          <option value="Learning">Learning</option>
            <option value="Others">Others</option>
        </select>
      </div>

      <button className="add-btn" type="submit">
        Add Todo
      </button>
    </form>
  );
}
