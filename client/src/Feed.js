import LikeButton from './LikeButton';
import React, { useState, useEffect } from "react"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { useParams } from 'react-router-dom';
import CommentSection from './Comments/CommentSection';
import "./App.css"

function Feed() {
    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [posts, setPosts] = useState([]);
    const [postImages, setPostImages] = useState({});
    const urlparams = useParams();

    let url;
    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if ((data.val().community === urlparams.community) || (urlparams.community === undefined)) {
                var newChild = [data.val().content, data.val().email, data.val().community, data.ref.key, data.val().likes, data.val().file]
                setPosts((posts) => [newChild, ...posts])
                setCommentsToggle(false);
            }
            if (data.val().file) {
                fetch("/getFile", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ key: data.key })
                })
                    .then(response => {
                        if (response.ok) {
                            return response.blob();
                        }
                        throw new Error("Failed to fetch file");
                    })
                    .then(blob => {
                        const url = URL.createObjectURL(blob);
                        setPostImages(prevImages => {
                            return { ...prevImages, [data.key]: url }
                        })
                    })
                    .catch(error => {
                        console.error("Error fetching file:", error);
                    })
            }
        })
    }, []);


    const [postIndex, setPostIndex] = useState();
    const [commentsToggle, setCommentsToggle] = useState(false);
    const handleClick = (index) => {
        setPostIndex(index);
        setCommentsToggle((current) => (!current))
    }

    return (
        <>
            <div style={{ marginTop: "50px" }}>
                {posts.map((AllPosts, index) => {
                    return (
                        <>
                            <div className='feed'>
                                <div key={index}>
                                    <p>{AllPosts[2]} / {AllPosts[1]}</p>
                                    <h2>{AllPosts[0]}</h2>
                                    {
                                        (
                                            (AllPosts[5] != 'no file') &&
                                            <>
                                                <img src={postImages[AllPosts[3]]} alt="unsupported file type" style={{ marginBottom: '10px', width: '100%', height: 'auto' }} /><br />
                                            </>
                                        )

                                    }
                                    <LikeButton postID={AllPosts[3]} likes={AllPosts[4]} /> <button onClick={() => handleClick(index)}>comments</button>
                                </div>
                                {commentsToggle && index === postIndex && <CommentSection postID={AllPosts[3]} />}
                            </div>
                            <br></br>
                        </>
                    )
                })}
            </div>
        </>
    );
}

export default Feed;