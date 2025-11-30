import React from "react";
import theme from "../../hooks/theme";
import { useGlobalContext } from "../../context/context";
import { IoSearch } from "react-icons/io5";

function Header() {
  const GlobalContext = useGlobalContext();

  return (
    <div
      className={`${theme(
        GlobalContext.theme.value
      )} flex  justify-around items-center border-b  h-[10%] shadow-md`}
    >
      <h1 className="logo text-xl m-2 p-2  whitespace-nowrap    ">Todo App</h1>
      <div
        className={`${
          GlobalContext.theme.value ? "" : ""
        }  py-4 w-full md:w-[65%] px-5 flex items-center justify-center rounded-full cursor-pointer relative`}
      >
        <input
          type="text"
          placeholder="Search..."
          id="headerSearch"
          className={` ${
            GlobalContext.theme.value
              ? "bg-gray-700 text-gray-200"
              : "bg-white text-black  border-gray-400"
          } border         h-[90%] w-full  py-3 px-4 outline-none rounded-full`}
        />
        <IoSearch
          className={`  max-sm:hidden text-[1.3rem] text-gray-400  absolute right-12   ml-auto`}
        />
      </div>
      <div>
           <div
        className={`${
          GlobalContext.theme.value ? "bg-white" : "bg-black"
        } text-xl m-2   whitespace-nowrap w-16 h-9 pt-1 cursor-pointer dark:border-slate-700 dark:bg-slate-800 border   transition-colors duration-500 border-[#e5eaf2]  rounded-full relative`}
        onClick={() => GlobalContext.theme.setValue(!GlobalContext.theme.value)}
      >
        <div
          className={`${
            GlobalContext.theme.value
              ? "left-[5%] bg-black"
              : "left-[50%] bg-white"
          }   w-7 h-7  absolute  flex justify-center items-center   transition-all duration-500 rounded-full `}
          style={{ boxShadow: "1px 2px 5px 2px rgb(0,0,0,0.1)" }}
        >
          {GlobalContext.theme.value ? "🌙" : "☀️"}
        </div> 
      </div>
      </div>
      </div>
   
  );
}

export default Header;
