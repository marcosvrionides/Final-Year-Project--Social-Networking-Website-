import React, { useState, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function CommunitiesList() {

    const db = getDatabase();
    const postsRef = ref(db, '/posts');
    const [communities, setCommunities] = useState([]);

    useEffect(() => {
        onChildAdded(postsRef, (data) => {
            if (data.val().community !== "") {
                setCommunities((communities) => [...communities, data.val().community])
            }
        })
    }, []);

    var noDuplicatesCommunities = [];
    var index = 0;
    for (let i = 0; i < communities.length; i++) {
        if (!noDuplicatesCommunities.includes(communities[i])) {
            noDuplicatesCommunities[index] = communities[i]
            index++;
        }
    }

    return (
        <>
            <ul>
                {noDuplicatesCommunities.map((AllCommunities, index) => {
                    const url = "/home/".concat(AllCommunities);
                    return (
                        <>
                        <li><a key={index} href={url}>{AllCommunities}</a></li>
                        </>
                    )
                })}
            </ul>
        </>
    )
}

export default CommunitiesList