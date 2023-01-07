import React, { useState, useRef, useEffect } from "react";
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import AllComments from "./AllComments";
import "./Comments.css";


function CommentSection(props) {
    const inputRef = useRef(null);
    const [commentsUpdated, setCommentsUpdated] = useState(true);

    const SendComment = (event) => {

        event.preventDefault();

        if (inputRef.current.value != "") {
            let date = new Date().toJSON();
            fetch("/sendComment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userID: localStorage.getItem("userID"),
                    postID: props.postID,
                    comment: inputRef.current.value,
                    date: date
                })
            })
        }
        inputRef.current.value = "";

        // trigger a re-render of the AllComments component
        setCommentsUpdated(false);
        setTimeout(() => setCommentsUpdated(true), 500);
    }

    return (
        <>
            <hr />
            {commentsUpdated ? <div className="comments-container"> <AllComments postID={props.postID} /> </div> : <p>Loading comments...</p>}
            <form onSubmit={SendComment} className="comment-form">
                <input ref={inputRef} placeholder="comment..." className="comment-input" />
                <button type="submit" className="comment-button">send</button>
            </form>
        </>
    )
}

export default CommentSection