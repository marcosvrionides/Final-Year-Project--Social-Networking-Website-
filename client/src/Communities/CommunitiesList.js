import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded } from "firebase/database";
import "./Communities.css"

function CommunitiesList() {

    const db = getDatabase();
    const communitiesRef = ref(db, '/communities');
    const [communities, setCommunities] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        onChildAdded(communitiesRef, (data) => {
            setCommunities((communities) => [...communities, data.val().name])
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
            {noDuplicatesCommunities.slice(0, showAll ? noDuplicatesCommunities.length : 5).map((AllCommunities, index) => {
                const url = "/home/".concat(AllCommunities);
                return (
                    <div key={index}>
                        <a href={url}><button className="communities_list">{AllCommunities}</button></a><br />
                    </div>
                )
            })}
            {noDuplicatesCommunities.length > 5 && (
                <div>
                    {!showAll && (
                        <button className="show_all" onClick={() => setShowAll(true)}>Show All Communities: {noDuplicatesCommunities.length}</button>
                    )}
                </div>
            )}
        </>
    )
}

export default CommunitiesList