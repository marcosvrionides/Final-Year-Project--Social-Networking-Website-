import React, { useState, useEffect, useRef } from 'react'
import { getDatabase, ref, onValue } from "firebase/database";
import './Profile.css'
import { UserAuth } from '../Context/AuthContext'

const Profile = (props) => {

    const { user } = UserAuth();
    const userID = props.userID != undefined ? props.userID : user.uid;
    const currentUser = user.uid === userID;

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
                    about: userData.about || '',
                    photoURL: userData.profilePicture || ''
                });
            }
        });
    }, [userID]);

    const fileInputRef = useRef(null)
    const handleProfilePictureClick = () => {
        if (currentUser) {
            fileInputRef.current.click();
        }
    };

    const [profilePictureUrl, setProfilePictureUrl] = useState('');
    const handleProfilePictureUpload = (e) => {
        const profilePicture = e.target.files[0]
        const formData = new FormData();
        formData.append('profilePicture', profilePicture);
        formData.append('uid', user.uid);
        fetch("/setProfilePicture", {
            method: "POST",
            body: formData
        })
            .then((res) => {
                if (res.ok) {
                    getProfilePicture();
                }
            })
    }

    const getProfilePicture = (() => {
        if (userProfile.photoURL && userProfile.photoURL != '') {
            setProfilePictureUrl(userProfile.photoURL);
        } else {
            console.log('test')
            fetch("/getFile", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ key: userID })
            })
                .then(response => {
                    if (response.ok) {
                        return response.blob();
                    }
                }).then(blob => {
                    const url = URL.createObjectURL(blob);
                    setProfilePictureUrl(url)
                }).catch((error) => {
                    console.log(error)
                })
        }
    })

    useEffect(() => {
        if (userID) {
            getProfilePicture();
        }
    }, [userID, props])

    return (
        <div className='profile_container'>
            <button className="profile_picture" onClick={handleProfilePictureClick}>
                <img
                    src={profilePictureUrl}
                    alt='Profile'
                    referrerPolicy="no-referrer"
                />
            </button>
            <input
                type='file'
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleProfilePictureUpload}
            />
            <hr style={{ width: "80%" }} />
            <p>{userProfile.displayName}</p>
        </div>
    )
}

export default Profile
