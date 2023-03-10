import './NavigationBar.css';
import React, { useState, useEffect, Component } from 'react';
import { UserAuth } from '../Context/AuthContext';
import UserSearch from '../Search/UserSearch';
import { FiSettings, FiMenu } from 'react-icons/fi';
import { BiLogOut, BiHomeAlt2 } from 'react-icons/bi';

function Navigationbar(props) {

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedDarkMode = localStorage.getItem('isDarkMode');
    setIsDarkMode(storedDarkMode === 'true');
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const { logOut } = UserAuth();

  const handleSignOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.log(error);
    }
  }

  const [toggle_left_sidebar, set_toggle_left_sidebar] = useState(false);
  const handleMenuButtonClick = () => {
    set_toggle_left_sidebar(!toggle_left_sidebar);
    props.onChange(toggle_left_sidebar);
  }

  const [selectedUser, setSelectedUser] = useState({})
  const [accountUrl, setAccountUrl] = useState()
  const handleSelectedUser = (user) => {
    setSelectedUser(user);
    setAccountUrl('account/'.concat(selectedUser.uid))
  }

  return (
    <div className='navbar_container'>
      <a className='flex_child' id='home' href='/home'>
        <button className='homepage_button'><BiHomeAlt2 /><br />Home</button>
      </a>
      <a style={{ flex: 1 }} href={accountUrl}>
        <UserSearch selectedUser={handleSelectedUser} />
      </a>
      <a className='flex_child' id='logout' href="/login">
        <button className='logout_button' onClick={handleSignOut}><BiLogOut /><br />Logout</button>
      </a>
      <a className='flex_child' id='menu'>
        <button className='menu_button' onClick={handleMenuButtonClick}><FiMenu /></button>
      </a>
      <a className='flex_child' id='settings' href='/settings'>
        <button className='settings_button'><FiSettings /><br />Settings</button>
      </a>
    </div>
  );
}

export default Navigationbar;