import React, { useState, useEffect } from 'react';
import './Settings.css';
import { UserAuth } from '../Context/AuthContext';

function Settings() {
    const { user } = UserAuth();

    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const storedDarkMode = localStorage.getItem('isDarkMode');
        setIsDarkMode(storedDarkMode === 'true');
    }, []);    

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const handleSetDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        localStorage.setItem('isDarkMode', !isDarkMode)
    }
    
    return (
        <div className='container'>
            <button onClick={() => handleSetDarkMode()}>Toggle Dark Mode</button><br />
            <a href={'/account/'.concat(user.uid)}><button>Profile</button></a>
        </div>
    );
}

export default Settings;
