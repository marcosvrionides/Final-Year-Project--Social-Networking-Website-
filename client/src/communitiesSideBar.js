import React, { useState, useEffect } from "react";
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";


const communitiesSideBar = () => {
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

    var communitiesList = []
    for (let i = 0; i < communities.length; i++) {
        if (i % 2) {
            communitiesList = [communities[i], ...communitiesList]
        }
    }

    var noDuplicatesCommunitiesList = [];
    var index = 0;
    for (let i = 0; i < communitiesList.length; i++) {
        if (noDuplicatesCommunitiesList.includes(communitiesList[i])) {
        } else {
            noDuplicatesCommunitiesList[index] = communitiesList[i]
            index++;
        }
    }

    return (
        <>
            <div
                style={{
                    border: "3px solid black"
                }}>
                <input type="text" placeholder="search..."></input>

            </div>
            {noDuplicatesCommunitiesList.map((AllCommunities, index) => {
                const url = "/home/".concat(AllCommunities);
                return (
                    <>
                        <ul key={index}
                            style={{
                                textAlign: "left",
                                margin: "auto",
                                border: "3px solid black",
                                padding: "10px"
                            }}>
                            <li><a href={url}>{AllCommunities}</a></li>
                        </ul>
                    </>
                )
            })}
        </>
    )
}

export default communitiesSideBar