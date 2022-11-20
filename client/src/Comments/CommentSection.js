import React, { useState, useRef, useEffect } from "react";
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import AllComments from "./AllComments"


function CommentSection(props) {
    const inputRef = useRef(null);
    const SendComment = () => {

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
    }

    return (
        <>
            <hr />
            <AllComments postID={props.postID} />
            <input ref={inputRef} placeholder="comment..." style={{ flexGrow: "3", border: "0em" }} /> <button onClick={SendComment} style={{ flexGrow: "1", border: "0em" }}>send</button>
        </>
    )
}

export default CommentSection