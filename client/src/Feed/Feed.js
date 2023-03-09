import LikeButton from '../LikeButton';
import React, { useState, useEffect, useRef } from "react"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { useParams } from 'react-router-dom';
import CommentSection from '../Comments/CommentSection';
import "../App.css"
import { UserAuth } from '../Context/AuthContext';
import PostSettings from '../PostSettings/PostSettings';

function Feed() {

    const [isDarkMode, setIsDarkMode] = useState(false);
    
    useEffect(() => {
        const storedDarkMode = localStorage.getItem('isDarkMode');
        setIsDarkMode(storedDarkMode === 'true');
    }, [])

    useEffect(() => {
        console.log(isDarkMode)
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [posts, setPosts] = useState([]);
    const [postFiles, setPostFiles] = useState({});
    const urlparams = useParams();
    const { user } = UserAuth();

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if ((data.val().community === urlparams.community) || (urlparams.community === undefined)) {
                var newChild = [data.val().content, data.val().email, data.val().community, data.ref.key, data.val().likes, data.val().file]
                setPosts((posts) => [newChild, ...posts])
                setCommentsToggle(false);
            }
            if (data.val().file !== 'no file') {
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
                        setPostFiles(prevFiles => {
                            return { ...prevFiles, [data.key]: url }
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
    const commentSectionRef = useRef(null);
    const handleClick = (index) => {
        setPostIndex(index);
        setCommentsToggle((current) => (!current))
    }

    useEffect(() => {
        const handleClickOutsideCommentSection = (e) => {
            if (commentSectionRef.current && !commentSectionRef.current.contains(e.target) && e.target.tagName !== 'BUTTON') {
                setCommentsToggle(false);
            }
        }
        if (commentsToggle) {
            document.addEventListener('click', handleClickOutsideCommentSection)
        }

        return () => {
            document.removeEventListener('click', handleClickOutsideCommentSection);
        };
    }, [commentsToggle])

    const [showSettings, setShowSettings] = useState("");
    const toggleSettings = (e) => {
        if (showSettings.length > 0) {
            setShowSettings("");
        } else {
            setShowSettings(e);
        }
    }

    const handlePostDelete = (postId) => {
        setPosts((prevPosts) => prevPosts.filter((post) => post[3] !== postId));
        setShowSettings("");
    };

    return (
        <>
            {posts.map((AllPosts, index) => {
                return (
                    <div key={index} className='feed'>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <p>{AllPosts[2]} / {AllPosts[1]}</p>{user.email === AllPosts[1] && <button className='post_settings_button' onClick={() => toggleSettings(AllPosts[3])}>...</button>}
                            </div>
                            <h2>{AllPosts[0]}</h2>
                            {(
                                (AllPosts[5].endsWith('.jpg') || AllPosts[5].endsWith('.jpeg') || AllPosts[5].endsWith('.png')) ? (
                                    <><img src={postFiles[AllPosts[3]]} alt="loading..." style={{ marginBottom: '10px', width: '100%', height: 'auto' }} /> <br /></>
                                ) : (AllPosts[5].endsWith('.mp4') || AllPosts[5].endsWith('.webm') ? (
                                    <><video controls src={postFiles[AllPosts[3]]} style={{ marginBottom: '10px', width: '100%', height: 'auto' }} /> <br /></>
                                ) : (AllPosts[5] !== 'no file') ? (
                                    <><a href={postFiles[AllPosts[3]]} download>{AllPosts[5]}</a> <br /></>
                                ) : null
                                )
                            )}
                            <LikeButton postID={AllPosts[3]} likes={AllPosts[4]} /> <button onClick={() => handleClick(index)}>Comments</button>
                        </div>
                        {commentsToggle && index === postIndex &&
                            <div className='comments-master-container' ref={commentSectionRef}>
                                <CommentSection postID={AllPosts[3]} />
                            </div>
                        }

                        {showSettings === AllPosts[3] && (
                            <div style={{ backgroundColor: 'red', borderRadius: '1em', marginTop: '1%', padding: '1%' }}>
                                <PostSettings postID={AllPosts[3]} onDelete={handlePostDelete} />
                            </div>
                        )}

                    </div>
                )
            })}
        </>
    );
}

export default Feed;