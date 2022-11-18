import React, { useState, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function AllComments(props) {

    const db = getDatabase();
    const commentsRef = ref(db, '/comments/' + props.postID);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        onChildAdded(commentsRef, (snapshot) => {
            snapshot.forEach(childSnapshot => {
                setComments((comments) => [...comments, {commenter: childSnapshot.key, comment: childSnapshot.val().comment}]);
            })
        })
    }, []);

    return (
        <>
            <ul>
                {(comments.slice(0, comments.length/2)).map((AllComments, index) => {
                    return (
                        <>
                        <li><a key={index}>{AllComments.commenter}: {AllComments.comment}</a></li>
                        </>
                    )
                })}
            </ul>
        </>
    )
}

export default AllComments