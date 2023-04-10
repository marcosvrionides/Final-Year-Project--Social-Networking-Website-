import React, { useState, useEffect } from 'react'
import { getDatabase, ref, onValue } from "firebase/database";
import './Profile.css'
import { UserAuth } from '../Context/AuthContext'

const Profile = (props) => {

    const { user } = UserAuth();
    const userID = props.userID != undefined ? props.userID : user.uid;

    const db = getDatabase();
    const usersRef = ref(db, '/users/'.concat(userID));
    const [userProfile, setUserProfile] = useState({ displayName: '', email: '', about: '' });

    useEffect(() => {
        onValue(usersRef, (snapshot) => {
            const userData = snapshot.val();
            if (userData) {
                setUserProfile({
                    displayName: userData.displayName || '',
                    email: userData.email || '',
                    about: userData.about || ''
                });
            }
        });
    }, [userID]);

    return (
        <div className='profile_container'>
            <button className='profile_picture'>
                {userID === user.uid && !userProfile[3] &&
                    <img src={user.photoURL} alt='Profile' referrerPolicy="no-referrer" />}
            </button>
            <hr style={{ width: "80%" }} />
            <p>{userProfile.displayName}</p>
        </div>
    )
}

export default Profile
