import React, { useState, useEffect } from "react";
import database from './firebase';
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "./Context/AuthContext";

const LikeButton = (props) => {
  const { user } = UserAuth();
  console.log(user.uid)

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
    <button onClick={handleClick}>
      <span>Like | {likes}</span>
    </button>
  );
};

export default LikeButton;