import { useEffect, useState } from "react";
import { useGlobalContext } from "../context/context";

 

 export  default function Data (){
  let [data ,setData] = useState( useGlobalContext())
 
  
 

 

const todos =  data.todos.value
console.log(todos);
 
return todos

}

 
// const Data =  [
//   {
//     id: 1,
//     title: "Buy groceries",
//     description: "Milk, eggs, bread, fruits.",
//     completed: false
//   },
//   {
//     id: 2,
//     title: "Finish React project",
//     description: "Complete UI components and integrate API.",
//     completed: true
//   },
//   {
//     id: 3,
//     title: "Call mom",
//     description: "Check in and talk about weekend plans.",
//     completed: false
//   },
//   {
//     id: 4,
//     title: "Workout",
//     description: "45 mins cardio + strength training.",
//     completed: true
//   },
  
// ];



 