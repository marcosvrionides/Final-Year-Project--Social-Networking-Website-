import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "./Context/AuthContext";
import './App.css'
import { AiOutlineHeart } from 'react-icons/ai'
import { FcLike } from 'react-icons/fc'

const LikeButton = (props) => {
  const { user } = UserAuth();

  const db = getDatabase();
  const likesRef = ref(db, '/likes/'.concat(props.postID).concat('/').concat(user.uid));
  const [likes, setLikes] = useState(props.likes);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
      onChildAdded(likesRef, (snapshot) => {
        setIsClicked(snapshot.val());
      })
  }, []);

  const handleClick = () => {
    if (isClicked) {
      fetch("/setLike", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID: user.uid,
          postID: props.postID,
          like: false
        })
      })
        .then(setLikes(likes - 1));
    } else {
      fetch("/setLike", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID: user.uid,
          postID: props.postID,
          like: true
        })
      })
        .then(setLikes(likes + 1));
    }
    setIsClicked(!isClicked);
  };

  return (
    <button className="like_button" onClick={handleClick}>{isClicked ? <FcLike /> : <AiOutlineHeart />} | {likes} likes</button>
  );
};

export default LikeButton;