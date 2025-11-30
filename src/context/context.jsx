import React, { createContext, useState, useContext, useEffect } from "react";
import { setLocalStorage, useLocalStorage } from "../hooks/localStorage";

const GlobalContext = createContext({});
export function ContextProvider({ children }) {
  const LocalStorage = useLocalStorage();
  const [theme, setTheme] = useState(LocalStorage.isDarkMode);
  const [todos, setTodos] = useState(LocalStorage.todos);

  useEffect(() => {
   setLocalStorage('todos', todos);
    setLocalStorage('isDarkMode', theme);
  }, [todos,theme]);

  return (
    <>
      <GlobalContext.Provider
        value={{
          theme: { value: theme, setValue: setTheme },
          todos: { value: todos, setValue: setTodos },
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
