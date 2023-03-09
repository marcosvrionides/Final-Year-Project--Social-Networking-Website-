import React, { useState, useEffect } from 'react';
import './Settings.css';

function Settings() {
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
            <button onClick={() => handleSetDarkMode()}>Toggle Dark Mode</button>
        </div>
    );
}

export default Settings;
