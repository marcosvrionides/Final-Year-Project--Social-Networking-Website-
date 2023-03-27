import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";
import '../App.css';
import { AiOutlineHeart } from 'react-icons/ai';
import { FcLike } from 'react-icons/fc';
import Likers from './Likers';
import { AiOutlineClose } from 'react-icons/ai';

const LikeButton = (props) => {
  const { user } = UserAuth();

  const db = getDatabase();
  const likesRef = ref(db, '/likes/'.concat(props.postID));
  const [likes, setLikes] = useState(0);
  const [isClicked, setIsClicked] = useState(false);
  const [likers, setLikers] = useState([])

  useEffect(() => {
    setLikers([]);
    setIsClicked(false);
    onChildAdded(likesRef, (snapshot) => {
      setLikers((likers) => [...likers, snapshot.key])
      if (snapshot.key === user.uid) {
        setIsClicked(snapshot.val());
      }
    })
  }, [props]);

  useEffect(() => {
    setLikes(likers.length)
  }, [likers])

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

  const [showLikers, setShowLikers] = useState(false)

  return (
    <>
      <button className="like_button" onClick={handleClick}>{isClicked ? <FcLike /> : <AiOutlineHeart />}</button>
      <button className="like_button" onClick={() => setShowLikers(!showLikers)}>{likes}{likes === 1 ? <> Like</> : <> Likes</>}</button>
      {showLikers &&
        <div className="likers_master_container">
          <button className='close_like_button' onClick={() => setShowLikers(!showLikers)}><AiOutlineClose /></button>
          <Likers likers={likers} />
        </div>
      }
    </>
  );
};

export default LikeButton;