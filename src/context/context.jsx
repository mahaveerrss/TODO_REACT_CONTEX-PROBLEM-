import React, { createContext, useState, useContext, useEffect } from "react";
 import useLocalStorage ,{ setLocalStorage, } from "../hooks/localStorage";

const GlobalContext = createContext({});
export function ContextProvider({ children }) {
  const LocalStorage= useLocalStorage();
  const [theme, setTheme] = useState(LocalStorage.isDarkMode);
  const [todos, setTodos] = useState(LocalStorage.todos);
   
  const [user, setUser] = useState(LocalStorage.user);
 
  const [currentWindow, setCurrentWindow] = useState("Dashboard");

  useEffect(() => {
   setTodos(todos)

   console.log(useLocalStorage(),LocalStorage , "!!!!!!!!!!")
   console.log(todos)
    
  }, [todos]);
 
 
 




  useEffect(() => {
    setLocalStorage('isDarkMode', theme);
  }, [theme]);
  useEffect(() => {
    setLocalStorage('user', user);
  }, [user]);
  

  return (
    <>
      <GlobalContext.Provider
        value={{
           
          theme: { value: theme, setValue: setTheme },
          todos: { value: todos, setValue: setTodos },

          user: { value: user, setValue: setUser },
          currentWindow: { value: currentWindow, setValue: setCurrentWindow},
           
        }}
      >
        {children}
      </GlobalContext.Provider>
    </>
  );
}

export function useGlobalContext() {
  return useContext(GlobalContext);
}
