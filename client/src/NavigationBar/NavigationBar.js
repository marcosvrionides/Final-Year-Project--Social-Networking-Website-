import './NavigationBar.css';
import React, { useState, Component } from 'react';
import { UserAuth } from '../Context/AuthContext';
import AccountSearch from '../Account/AccountSearch';

function Navigationbar(props) {

  const { logOut } = UserAuth();

  const handleSignOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.log(error);
    }
  }

  const [toggle_left_sidebar, set_toggle_left_sidebar] = useState(false);
    const handleClick = () => {
        set_toggle_left_sidebar(!toggle_left_sidebar);
        props.onChange(toggle_left_sidebar);
    }

  return (
    <div className='navbar_container'>
      <a className='flex_child' href='/home'>
        <button className='homepage_button'>StudentsThoughts.com</button>
      </a>
      <AccountSearch />
      <a className='flex_child' href="/login">
        <button className='logout_button' onClick={handleSignOut}>Logout</button>
      </a>
      <a className='flex_child'>
        <button className='menu_button' onClick={handleClick}>Menu</button>
      </a>
    </div>
  );
}

export default Navigationbar;