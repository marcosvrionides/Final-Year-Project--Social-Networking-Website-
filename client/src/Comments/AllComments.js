import React, { useState, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded } from "firebase/database";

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
            setUsers((users) => [...users, {name: snapshot.val().full_name, key: snapshot.key}])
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
    let noDuplicateComments = comments.filter((v,i,a)=>a.findIndex(v2=>(v2.commentID===v.commentID))===i)
    noDuplicateComments.sort((a, b) => (a.date > b.date) ? 1 : -1);

    return (
        <>
        <div>Comments: ({noDuplicateComments.length})</div>
            {noDuplicateComments.map((AllComments, index) => {
                return (
                    <>
                        <a key={index}>{AllComments.commenter}: {AllComments.comment}</a><br />
                    </>
                )
            })}
        </>
    )
}

export default AllComments