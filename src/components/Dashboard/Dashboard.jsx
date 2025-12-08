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
  const data = Data();
  const AddTodos = function (arr) {
    data.todos.setValue(arr);
    setSorted((prev) => {
      return [...prev, arr];
    });
  };

  const isDarkMotde = data.theme.value;
  const themes = theme(isDarkMotde);

  const [sorted, setSorted] = useState(data.LocalStorageState.value.todos);

  const [isEditWindowOn, setIsEditWindowOn] = useState(false);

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
    <div
      className={`dashboard flex w-full overflow-hidden h-full relative ${themes}`}
    >
      <div
        className={` ${
          isEditWindowOn
            ? "w-full  top-0   overflow-hidden absolute z-10 backdrop-blur-lg flex flex-col justify-center items-center"
            : "hidden"
        } `}
      >
        <TodoInput />
          <button
          onClick={() => {
             setIsEditWindowOn(false)
          }}
          className="status !text-white !bg-red-600  !text-xs   m-0 !rounded-full cursor-pointer    hover:!bg-red-700 font-bold   "
        >
          close
        </button>
      </div>
      <TodoInput onAdd={AddTodos} />
      <div>
        <SortDropdown onSort={setSorted} sortOptions={sortOptions} />
        <List
          setIsEditWindowOn={setIsEditWindowOn}
          delTodo={GC.delTodo}
          setSorted={setSorted}
          arr={sorted}
        />
      </div>
    </div>
  );
}
