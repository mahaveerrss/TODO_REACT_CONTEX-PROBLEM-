import React from "react";
import theme from "../../hooks/theme";
// import { useGlobalContext } from "../../context/context";
import Data from "../../hooks/data";
import { IoSearch } from "react-icons/io5";

function Header() {
  const GlobalContext = Data().theme;

  return (
    <div
      className={`${theme(
        GlobalContext.value
      )} flex  justify-around items-center border-b  h-[10%] shadow-md`}
    >
      <h1 className="logo text-xl m-2 p-2  whitespace-nowrap    ">Todo App</h1>
      <div
        className={`${
          GlobalContext.value
            ? "  !text-gray-200 focus:!outline outline"
            : "focus:!outline !outline-black !bg-gray-400 !text-black outline"
        } bg-[#1a1a1a] backdrop-blur-2xl 
          py-4 w-full md:w-[65%] px-5 flex items-center justify-center rounded-full cursor-pointer relative`}
      >
        <input
          type="text"
          placeholder="Search..."
          id="headerSearch"
          className={`${
            GlobalContext.value
              ? "  !text-gray-200  outline-0"
              : "  !bg-gray-400 !text-black outline-0"
          } bg-[#1a1a1a] backdrop-blur-2xl `}
        />
        <IoSearch
          className={`${
            GlobalContext.value ? "text-white" : "text-black"
          }  max-sm:hidden text-[1.3rem]   absolute right-12   ml-auto`}
        />
      </div>
      <div>
        <div
          className={`${
            GlobalContext.value ? "bg-white" : "bg-black"
          } text-xl m-2   whitespace-nowrap w-16 h-9 pt-1 cursor-pointer dark:border-slate-700 dark:bg-slate-800 border   transition-colors duration-500 border-[#e5eaf2]  rounded-full relative`}
          onClick={() => GlobalContext.setValue(!GlobalContext.value)}
        >
          <div
            className={`${
              GlobalContext.value ? "left-[5%] bg-black" : "left-[50%] bg-white"
            }   w-7 h-7  absolute  flex justify-center items-center   transition-all duration-500 rounded-full `}
            style={{ boxShadow: "1px 2px 5px 2px rgb(0,0,0,0.1)" }}
          >
            {GlobalContext.value ? "🌙" : "☀️"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
