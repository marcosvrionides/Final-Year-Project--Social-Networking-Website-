import './NavigationBar.css';
import React, { Component }  from 'react';
import { UserAuth } from '../Context/AuthContext';

function Navigationbar() {

  const { logOut } = UserAuth();

  const Logout = () => {
    localStorage.removeItem("authenticated");
    localStorage.removeItem("user");
    localStorage.removeItem("userID");
    console.log('logging out')
    handleSignOut();
  }
  
  const handleSignOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.log(error);
    }
  }

  return (
      <div className='navbar_container'>
        <a className='flex_child' href='/home'>
          <button className='homepage_button'>StudentsThoughts.com</button>
        </a>
        <a className='flex_child' href="account">
          <button className='account'>My account</button>
        </a>
        <a className='flex_child' href="/login">
          <button className='logout_button' onClick={Logout}>Logout</button>
        </a>
      </div>
  );
}

export default Navigationbar;