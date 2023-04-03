import React, { useState, useEffect } from 'react'
import { getDatabase, ref, onChildAdded } from "firebase/database";
import './Profile.css'
import { UserAuth } from '../Context/AuthContext'

const Profile = (props) => {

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
    const usersRef = ref(db, '/users/'.concat(userID));
    const [userProfile, setUserProfile] = useState([]);

    useEffect(() => {
        onChildAdded(usersRef, (data) => {
            setUserProfile((userProfile) => [...userProfile, data.val()])
        })
    }, [userID]);
    console.log(userProfile)

    return (
        <div className='profile_container'>
            <button className='profile_picture'>
                {userID === user.uid && !userProfile[3] &&
                    <img src={user.photoURL} alt='Profile' referrerPolicy="no-referrer" />}
            </button><br />
            <hr style={{ width: "80%" }} />
            <p>{userProfile[1]}</p>
        </div>
    )
}

export default Profile
