import { useState } from "react";
import "./Dashboard.css";
import theme from "../../hooks/theme";
import { useGlobalContext } from "../../context/context";
import TodoInput from "../sub_components/TodoInput/TodoInput";
import List from "../sub_components/List/List";
import Data from "../../hooks/data";
import SortDropdown from "../sub_components/SortDropDown/SortDropdown";

export default function Dashboard() {
    const GlobalContext = useGlobalContext();
    const AddTodo = GlobalContext.todos.setValue;
    const isDarkMotde = GlobalContext.theme.value;
    const themes = theme(isDarkMotde);
     
    const [sorted,setSorted] = useState(Data())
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
      <TodoInput onAdd={AddTodo}/>
    <div>
      <SortDropdown onSort={setSorted} sortOptions={sortOptions} />
      <List arr={sorted}/>
    </div>
    </div>
  );
}
