import React , {createContext,useState,useContext} from 'react';

const GlobalContext = createContext({});
export function ContextProvider({children}){
    const [theme, setTheme] = useState(true);
    return (
        <>
        <GlobalContext.Provider value={{theme :{value: theme, setValue: setTheme}}}>
            {children}
        </GlobalContext.Provider>
        </>
    )

}

export function useGlobalContext(){
    return useContext(GlobalContext);
}