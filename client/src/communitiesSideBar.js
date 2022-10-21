import React, { useState, useEffect } from "react"
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";


function communitiesSideBar() {
    const db = getDatabase();
    const communitiesRef = ref(db, '/communities');
    const [communities, setCommunities] = useState([]);

    useEffect(() => {
        onChildAdded(communitiesRef, (data) => {
            setCommunities((communities) => [...communities, data.key])
        })
    }, []);

    var communitiesList = []
    for (let i = 0; i < communities.length; i++) {
        if (i % 2) {
            communitiesList = [communities[i], ...communitiesList]
        }
    }
    console.log(communitiesList)

    return (
        <>
            <div
                style={{
                    border: "3px solid black"
                }}>
                <form><input type="text" placeholder="search..."></input></form>
                <form><input type="text" placeholder="+ Create a new community"></input></form>

            </div>
            {communitiesList.map((AllCommunities, index) => {
                return (
                    <>
                        <div key={index}
                            style={{
                                textAlign: "left",
                                margin: "auto",
                                border: "3px solid black",
                                padding: "10px"
                            }}>
                            <div >
                                {AllCommunities}
                            </div>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default communitiesSideBar