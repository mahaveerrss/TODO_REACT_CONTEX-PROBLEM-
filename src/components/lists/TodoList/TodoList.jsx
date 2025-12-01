import React, { useState } from 'react'
import List from '../../sub_components/List/List'
import Data from '../../../hooks/data.js';
import SortDropdown from '../../sub_components/SortDropDown/SortDropdown';

function TodoList() {
  const [sorted,setSorted] = useState(Data().todosLocal.value);
   const sortOptions = [
  {
    label: "Title (A–Z)",
    value: "title",
  },
  {
    label: "Completed",
    value: "completed",
  },
  {
    label: "Date Added",
    value: "id",
  },
];
 
  return (
    <div>
     <SortDropdown onSort={setSorted} sortOptions={sortOptions} />
     <List arr={sorted}/>
    </div>
  )
}

export default TodoList
