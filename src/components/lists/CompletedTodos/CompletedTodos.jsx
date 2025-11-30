import {useState} from 'react'
 
import List from '../../sub_components/List/List';
import Data from '../../../hooks/data';
import SortDropdown from '../../sub_components/SortDropDown/SortDropdown';

function CompletedTodos() {
  
 const [sorted,setSorted] = useState(Data)
      const sortOptions = [
  {
    label: "Title (A–Z)",
    value: "title",
  },
  
  {
    label: "Date Added",
    value: "id",
  },
];
 
  return (
    <div>
    <SortDropdown onSort={setSorted} sortOptions={sortOptions} />
      <List arr={sorted} />
    </div>
  )
}

export default CompletedTodos
