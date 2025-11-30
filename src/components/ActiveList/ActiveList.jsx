import React from 'react'
import Dashboard from '../Dashboard/Dashboard'
import { useGlobalContext } from '../../context/context'
import theme from '../../hooks/theme'
import CompletedTodos from '../lists/CompletedTodos/CompletedTodos';
import TodoList from '../lists/TodoList/TodoList';

function ActiveList() {
  const GlobalContext = useGlobalContext();
  const ActiveListObj = {Dashboard: <Dashboard></Dashboard>,Completed:<CompletedTodos></CompletedTodos>, "My Tasks": <TodoList></TodoList>}; 
  console.log([GlobalContext.currentWindow.value]);
  
  return (
    <div className={`  w-[90%] h-full   overflow-y-auto   ${theme(GlobalContext.theme.value)} `}>
      {ActiveListObj[GlobalContext.currentWindow.value]}
    </div>
  )
}

export default ActiveList
