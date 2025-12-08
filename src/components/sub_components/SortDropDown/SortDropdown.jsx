import { useState } from "react";
import "./SortDropdown.css";
import { useGlobalContext } from "../../../context/context";
 

export default function SortDropdown( {onSort , sortOptions} ) {
  const isDarkMode = useGlobalContext().theme.value;
  const [open, setOpen] = useState(false);
  const [selectedOption,setSelectedOption] = useState('Date')
 


  return (
    <div
      className={`sort-wrapper  !m-4 ${
        isDarkMode
          ? "!bg-gray-700 !text-gray-200 focus:!outline"
          : "focus:!outline !outline-black !bg-gray-400 !text-black !border-gray-400"
      } `}
    >
      <button
       
        className={`
        p-2 rounded-md outline font-medium cursor-pointer

       
           ${ isDarkMode
              ? "  !text-gray-200 focus:!outline !bg-[#171717] outline"
              : "focus:!outline-gray-900 focus:!outline !outline-black !bg-gray-400 !text-black outline"
          } bg-[#1a1a1a] backdrop-blur-2xl `}
        onClick={() => setOpen(!open)}
      >
        Order By : {selectedOption} ▼
      </button>

      {open && (
        <div className={`sort-menu
        isDarkMode
          ? "!bg-gray-700 text-gray-200 focus:outline"
          : "focus:!outline outline-black bg-gray-400 text-black border-gray-400"
      } rounded-[0]`}>

            {sortOptions?.map((option) => (
  <button
   className={`${
            isDarkMode
              ? "  !text-gray-200 focus:!outline !bg-[#171717] outline"
              : "focus:!outline-gray-900 focus:!outline !outline-black !bg-gray-400 !text-black outline"
          } bg-[#1a1a1a]   rounded-[0] backdrop-blur-2xl `}
    key={option.value}
    onClick={() => {
      onSort((prev)=> {
      return  handleSortChange(option.value,prev)
      });
      setOpen(false);
      setSelectedOption(option.label)
    }}
  >
    {option.label}
  </button>
))}


          {/* <button
            onClick={() => {
              onSort("title");
              setOpen(false);
            }}
          >
            Title (A–Z)
          </button>

          <button
            onClick={() => {
              onSort("completed");
              setOpen(false);
            }}
          >
            Completed
          </button>

          <button
            onClick={() => {
              onSort("id");
              setOpen(false);
            }}
          >
            Date Added
          </button> */}
        </div>
      )}
    </div>
  );
}


 function handleSortChange(sortBy,todos) {
  const sortedTodos = [...todos].sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    } else if (sortBy === "completed") {
      return !a.completed - !b.completed;
    } else if (sortBy === "id") {
      return a.id - b.id;
    }
    return 0;
  })
 return sortedTodos
};