import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import LikeButton from './LikeButton';
import React, { useState, useEffect } from "react"
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function Feed() {
    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            var newChild = [data.val().title, data.val().content, data.val().email]
            setPosts((posts) => [...posts, newChild])
        })
    }, []);

    var feedPosts = []
    for (let i = 0; i < posts.length; i++) {
        if (i % 2) {
            feedPosts = [posts[i], ...feedPosts]
        }
    }

    return (
        <div>
            {feedPosts.map((AllPosts, index) => {
                return (
                    <div>
                        <h1>{AllPosts[0]}</h1>
                        <h2>{AllPosts[2]}</h2>
                        <p>
                            {AllPosts[1]}
                        </p>
                        <LikeButton />
                    <br></br>
                    <br></br>
                    <br></br>
                    </div>

                )
            })}
        </div>
    );
}

export default Feed;