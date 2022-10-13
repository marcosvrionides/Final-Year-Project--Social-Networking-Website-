import React, { useState } from 'react';

const LikeButton = () => {
  const [like, setLike] = useState(0);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    if (isClicked) {
      setLike(like - 1);
    } else {
      setLike(like + 1);
    }
    setIsClicked(!isClicked);
  };

  return (
    <button className={ `like-button ${isClicked && 'liked'}` } onClick={ handleClick }>
      <span className="likes-counter">{ `Like | ${like}` }</span>
    </button>
  );
};

export default LikeButton;