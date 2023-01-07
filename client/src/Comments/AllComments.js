import React, { useState, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded } from "firebase/database";
import "./Comments.css";

function AllComments(props) {

    const db = getDatabase();
    const commentsRef = ref(db, '/comments/' + props.postID);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        onChildAdded(commentsRef, (snapshot) => {
            snapshot.forEach(childSnapshot => {
                setComments((comments) => [...comments, { commentID: childSnapshot.key, commenter: snapshot.ref.key, comment: childSnapshot.val().comment, date: childSnapshot.val().date }]);
            })
        })
    }, []);

    const usersRef = ref(db, '/users');
    const [users, setUsers] = useState([])

    useEffect(() => {
        onChildAdded(usersRef, (snapshot) => {
            setUsers((users) => [...users, { name: snapshot.val().full_name, key: snapshot.key }])
        })
    }, []);

    for (let i = 0; i < comments.length; i++) {
        for (let j = 0; j < users.length; j++) {
            if (comments[i].commenter === users[j].key) {
                comments[i].commenter = users[j].name
            }
        }
    }

    //remove duplicate comment objects
    let noDuplicateComments = comments.filter((v, i, a) => a.findIndex(v2 => (v2.commentID === v.commentID)) === i)
    noDuplicateComments.sort((a, b) => (a.date > b.date) ? 1 : -1);

    return (
        <div className="comment-section">
            {noDuplicateComments.map((AllComments, index) => {
                return (
                    <div className="comment" key={index}>
                        <span className="commenter">{AllComments.commenter}: </span>
                        <span className="comment-text">{AllComments.comment}</span>
                    </div>
                )
            })}
        </div>
    )



}

export default AllComments