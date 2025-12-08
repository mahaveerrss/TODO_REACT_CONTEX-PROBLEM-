import React, { createContext, useState, useContext, useEffect } from "react";
import useLocalStorage, { setLocalStorage } from "../hooks/localStorage";
 

const GlobalContext = createContext({});
export function ContextProvider({ children }) {
  
  const [LocalStorageState,setLocalStorageState] = useState(useLocalStorage())
  const [theme, setTheme] = useState(LocalStorageState.isDarkMode);
  const [todos, setTodos] = useState("");
  const [todosLocal, setTodosLocal] = useState(LocalStorageState.todos);

  const [user, setUser] = useState(LocalStorageState.user);

  const [currentWindow, setCurrentWindow] = useState("Dashboard");

  useEffect(() => {
      setLocalStorage("todos", todos);
 
       
    console.log(useLocalStorage())
   
 
 
 
    
 
  }, [todos]);

 
  useEffect(() => {
    setLocalStorage("isDarkMode", theme);
  }, [theme]);
  useEffect(() => {
    setLocalStorage("user", user);
  }, [user]);

  return (
    <>
      <GlobalContext.Provider
        value={{
          LocalStorageState : {value : LocalStorageState , setValue : setLocalStorageState},
          theme: { value: theme, setValue: setTheme },
          todos: { value: todos, setValue: setTodos },
          todosLocal: { value: todosLocal, setValue: setTodosLocal },
          delTodo:(value)=> {setLocalStorage('delTodo',value)}  ,

          user: { value: user, setValue: setUser },
          currentWindow: { value: currentWindow, setValue: setCurrentWindow },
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
