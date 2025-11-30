import React from 'react';
import Header from '../../components/Header/Header';
import Nav from '../../components/Nav/Nav';
import ActiveList from '../../components/ActiveList/ActiveList';

function UserPage() {
  return (

    <div className='w-full h-screen  '>
      <Header/>
      <div className='w-full h-[90%] flex '>
        <Nav/>
        <ActiveList/>
      </div>
    </div>
  )
}

export default UserPage
