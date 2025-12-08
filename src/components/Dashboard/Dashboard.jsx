import { useState } from "react";
import "./Dashboard.css";
import theme from "../../hooks/theme";
import { useGlobalContext } from "../../context/context";
import TodoInput from "../sub_components/TodoInput/TodoInput";
import List from "../sub_components/List/List";
import Data from "../../hooks/data";
 
import SortDropdown from "../sub_components/SortDropDown/SortDropdown";
 

export default function Dashboard() {
    const GC = useGlobalContext();
   const data = Data()
     const AddTodos =  function(arr){
      data.todos.setValue(arr)
      setSorted(prev =>{
        return [...prev,arr]
      })
     }
    

    const isDarkMotde = data.theme.value;
    const themes = theme(isDarkMotde);
     
    const [sorted,setSorted] = useState(data.LocalStorageState.value.todos)
    
     console.log(sorted);
     
   
    
      const sortOptions = [
  {
    label: "Title (A–Z)",
    value: "title",
  },
  {
    label: "Completed",
    value: "completed",
  },
  {
    label: "Date Added",
    value: "id",
  },
];

 
  

   

  return (
    <div className={`dashboard flex w-full h-full ${themes}`}>
      <TodoInput onAdd={AddTodos}/>
    <div>
      <SortDropdown onSort={setSorted} sortOptions={sortOptions} />
      <List delTodo={GC.delTodo} setSorted={setSorted} arr={ sorted}/>
    </div>
    </div>
  );
}
