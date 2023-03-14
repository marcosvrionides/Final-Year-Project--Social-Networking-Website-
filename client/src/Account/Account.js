import React, { useEffect, useState } from 'react';
import './Account.css';
import { useParams } from 'react-router-dom';
import Profile from '../Profile/Profile'
import { UserAuth } from '../Context/AuthContext';
import About from './About';
import { getDatabase, onChildAdded, ref } from "firebase/database";


function Account() {
    const urlparams = useParams();
    const userID = urlparams.userID;
    const { user } = UserAuth();
    const [viewingUser, setViewingUser] = useState({});

    useEffect(() => {
        if (user.uid === userID) {
            setViewingUser(user)
        } else {
            fetch('/searchUsers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    searchInput: userID
                })
            })
                .then(response => response.json())
                .then(response => {
                    setViewingUser(response[0])
                })
        }
    }, [])

    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [viewingUserPosts, setViewingUserPosts] = useState([])
    useEffect(() => {
        onChildAdded(postsRef, (post) => {
            if (post.val().email === viewingUser.email) {
                setViewingUserPosts((viewingUserPosts) => [...viewingUserPosts, post.val()])
            }
        })
    }, [viewingUser])

    return (
        <>
            <br />
            <Profile userID={userID} />
            <div style={{ display: 'flex', justifyContent: 'space-evenly', marginTop: "5%" }}>
                <div className='users_posts'>
                    {viewingUserPosts.map((viewingUserPosts, index) => (
                        <div key={index} className='post_container'>
                            <p>{viewingUserPosts.community}</p>
                            <h2>{viewingUserPosts.content}</h2>
                            <p>{viewingUserPosts.likes} likes</p>
                        </div>
                    ))}
                </div>
                <div className='users_about'>
                    <About />
                </div>
            </div>
        </>
    )
}

export default Account