import React, { useState, useEffect } from 'react';
import './Settings.css';
import { UserAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Settings() {
    const { user } = UserAuth();

    const navigate = useNavigate()
    useEffect(() => {
        if (user === null) {
            navigate('/login');
        }
    }, [user])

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

    const { logOut } = UserAuth();

    const handleSignOut = async () => {
        try {
            await logOut();
        } catch (error) {
            console.log(error);
        }
    }

    if (user !== null) {
        return (
            <div className='container'>
                <button onClick={() => handleSetDarkMode()}>Toggle Dark Mode</button><br />
                <a href={'/account/'.concat(user.uid)}><button>Profile</button></a><br />
                <button onClick={() => handleSignOut()}>Logout</button>
            </div>
        );
    }
}

export default Settings;
