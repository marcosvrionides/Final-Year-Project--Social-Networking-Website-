import LikeButton from './LikeButton';
import React, { useState, useEffect } from "react"
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import { useParams } from 'react-router-dom';

function Feed() {
    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [posts, setPosts] = useState([]);
    const urlparams = useParams();
    console.log(urlparams.community)

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if ((data.val().community === urlparams.community) || (urlparams.community === undefined)) {
                var newChild = [data.val().title, data.val().content, data.val().email, data.val().community]
                setPosts((posts) => [...posts, newChild])
            }
        })
    }, []);

    var feedPosts = []
    for (let i = 0; i < posts.length; i++) {
        if (i % 2) {
            feedPosts = [posts[i], ...feedPosts]
        }
    }

    return (
        <>
            {feedPosts.map((AllPosts, index) => {
                return (
                    <>
                        <div key={AllPosts.email + index}
                            align='center'
                            style={{
                                textAlign: "left",
                                margin: "auto",
                                width: "50%",
                                border: "3px solid black",
                                padding: "10px"
                            }}>
                            <div >
                                <p>{AllPosts[3]} / {AllPosts[2]}</p>
                                <h3>{AllPosts[0]}</h3>
                                <h2>
                                    {AllPosts[1]}
                                </h2>
                                <LikeButton />
                            </div>
                        </div>
                        <br></br>
                    </>
                )
            })}
        </>
    );
}

export default Feed;