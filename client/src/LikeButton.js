import React, { useState } from 'react';
import database from './firebase';
import { getDatabase, ref, child, set, get } from "firebase/database";

const LikeButton = (props) => {
  const [likes, setLikes] = useState(props.likes);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    if (isClicked) {
      fetch("/setLike", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID: localStorage.getItem("userID"),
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
          userID: localStorage.getItem("userID"),
          postID: props.postID,
          like: true
        })
      })
        .then(setLikes(likes + 1));
    }
    setIsClicked(!isClicked);
  };

  return (
    <button onClick={handleClick}>
      <span>Like | {likes}</span>
    </button>
  );
};

export default LikeButton;