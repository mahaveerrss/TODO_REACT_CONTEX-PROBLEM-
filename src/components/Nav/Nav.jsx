
import { useEffect, useRef, useState } from "react";
import { useGlobalContext } from "../../context/context";
import theme from "../../hooks/theme";

export default function SideNav() {

    const GlobalContext = useGlobalContext();

    const isDarkMode = GlobalContext.theme.value;

    const SetActiveWindow = GlobalContext.currentWindow.setValue;

   

    const [activeList,setActiveList] = useState('Dashboard');
    const [activeListEle,setActiveListEle] = useState(document.getElementById('Dashboard'));


    useEffect(() => {
      
        activeListEle?.classList?.add("bg-blue-900");
        activeListEle?.classList?.add("border-r-4");
          SetActiveWindow(activeList);
       
        

        return () => {
            activeListEle?.classList?.remove("bg-blue-900");
            activeListEle?.classList?.remove("border-r-4");
           
        
          
        };
    }, [activeList]);

  return (
    <div
      className={`
        h-full w-[10%]   py-8 border-r flex flex-col gap-6 shadow-md
         overflow-y-auto 
        ${theme(isDarkMode)}
      `}
    >
   
   

      {/* Navigation Links */}
      <nav className="flex flex-col justify-center items-center gap-3 mt-4">
        <SideNavItem
          label="Dashboard"
          isDarkMode={isDarkMode}
            setActiveList={setActiveList}
            setActiveListEle={setActiveListEle}
             activeList={activeList}
             
        />

        <SideNavItem
          label="My Tasks"
          isDarkMode={isDarkMode}
            setActiveList={setActiveList}
            setActiveListEle={setActiveListEle}
        />

        <SideNavItem
          label="Completed"
          isDarkMode={isDarkMode}
            setActiveList={setActiveList}
            setActiveListEle={setActiveListEle}
        />

        <SideNavItem
          label="Settings"
          isDarkMode={isDarkMode}
            setActiveList={setActiveList}
            setActiveListEle={setActiveListEle}
        />
      </nav>

      {/* Footer area */}
      <div className="mt-auto">
        <SideNavItem
          label="Logout"
          isDarkMode={isDarkMode}
          danger
        />
      </div>
    </div>
  );
}

function SideNavItem({ label, isDarkMode, danger ,setActiveList,setActiveListEle ,activeList}) {
  return (
    <button
    onClick={ (e)=>{setActiveListEle(e.currentTarget); setActiveList(label)} }
    id={label}
    
      className={` ${ activeList ===label?"bg-blue-900 border-r-4":""}
        w-full text-left px-3 flex justify-center items-center py-2   text-sm font-medium transition
        ${danger
          ? isDarkMode
            ? "text-red-400 hover:bg-red-500/10"
            : "text-red-600 hover:bg-red-600/10"
          : isDarkMode
            ? "text-white hover:text-gray-200 hover:bg-gray-700"
            : "text-black hover:text-white hover:bg-gray-400"
        }
      `}
    >
      {label}
    </button>
  );
}
