import React from 'react';
import './Account.css';
import { useParams } from 'react-router-dom';
import Profile from '../Profile/Profile'
import { UserAuth } from '../Context/AuthContext';
import About from './About';

function Account() {
    const urlparams = useParams();
    const userID = urlparams.userID;
    const { user } = UserAuth();

    if (user.uid === userID) {
        console.log('logged in user')
    }
    console.log(user)

    return (
        <>
            <br />
            <Profile userID={userID} />
            <div style={{display: 'flex', justifyContent: 'space-evenly', marginTop: "5%"}}>
                <div className='users_posts'>posts</div>
                <div className='users_about'><About /></div>
            </div>
        </>
    )
}

export default Account