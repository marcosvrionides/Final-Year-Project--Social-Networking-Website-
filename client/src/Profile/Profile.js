import React, { useState, useEffect } from 'react'
import { getDatabase, ref, onChildAdded } from "firebase/database";
import './Profile.css'
import { UserAuth } from '../Context/AuthContext'

function Profile(props) {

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

    const userID = props.userID;
    const { user } = UserAuth();

    const db = getDatabase();
    const usersRef = ref(db, '/users');
    const [userProfile, setUserProfile] = useState([]);

    useEffect(() => {
        onChildAdded(usersRef, (data) => {
            if (data.val().uid === userID) {
                setUserProfile(data.val());
            }
        })
    }, []);

    return (
        <>
            <div className='profile_container'>
                <button className='profile_picture'>{!userID && <img src={user.photoURL} alt='Profile' referrerPolicy="no-referrer" />}</button><br />
                <hr style={{ width: "80%" }} />
                {user && !userID && <p>{user.displayName}</p>}
                {userID && <p>{userProfile.displayName}</p>}
            </div>
        </>
    )
}

export default Profile
