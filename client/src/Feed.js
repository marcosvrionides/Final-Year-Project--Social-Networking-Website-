import LikeButton from './LikeButton';
import React, { useState, useEffect } from "react"
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import { useParams } from 'react-router-dom';
import CommentSection from './Comments/CommentSection';
import "./App.css"

function Feed() {
    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [posts, setPosts] = useState([]);
    const urlparams = useParams();

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if ((data.val().community === urlparams.community) || (urlparams.community === undefined)) {
                var newChild = [data.val().content, data.val().email, data.val().community, data.ref.key, data.val().likes]
                setPosts((posts) => [...posts, newChild])
                setCommentsToggle(false);
            }
        })
    }, []);

    var feedPosts = []
    for (let i = 0; i < posts.length; i++) {
        if (i % 2) {
            feedPosts = [posts[i], ...feedPosts]
        }
    }


    const [postIndex, setPostIndex] = useState();
    const [commentsToggle, setCommentsToggle] = useState(false);
    const handleClick = (index) => {
        setPostIndex(index);
        setCommentsToggle((current) => (!current))
    }

    return (
        <>
            {feedPosts.map((AllPosts, index) => {
                return (
                    <>
                        <div
                            className='feed'
                            align='center'
                            style={{
                                textAlign: "left",
                                width: "100%",
                                border: "3px solid black",
                                padding: "10px",
                                flexGrow: "3"
                            }}>
                            <div key={index}>
                                <p>{AllPosts[2]} / {AllPosts[1]}</p>
                                <h2>
                                    {AllPosts[0]}
                                </h2>
                                <LikeButton postID={AllPosts[3]} likes={AllPosts[4]} /> <button onClick={() => handleClick(index)}>comments</button>
                            </div>
                            {commentsToggle && index===postIndex && <CommentSection postID={AllPosts[3]} />}
                        </div>
                        <br></br>
                    </>
                )
            })}
        </>
    );
}

export default Feed;