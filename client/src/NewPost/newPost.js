import React, { useState, useEffect } from "react";
import "./NewPost.css"
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";

function newPost() {
    const { user } = UserAuth();

    const [content, setContent] = useState("");
    const [community, setCommunity] = useState("");

    const db = getDatabase();
    const communitiesRef = ref(db, '/communities');
    const [communities, setCommunities] = useState([]);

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

    var searchedCommunities = [];
    const [cleanedSearchedCommunities, setCleanedSearchedCommunities] = useState([]);
    const searchCommunities = (e) => {
        searchedCommunities = [];
        for (let i = 0; i < noDuplicatesCommunities.length; i++) {
            if (noDuplicatesCommunities[i].toLowerCase().includes((e.target.value).toLowerCase())) {
                searchedCommunities = [...searchedCommunities, noDuplicatesCommunities[i]]
            }
        }
        setCleanedSearchedCommunities([]);
        for (let i = 0; i < searchedCommunities.length; i++) {
            setCleanedSearchedCommunities((cleanedSearchedCommunities) => [...cleanedSearchedCommunities, searchedCommunities[i]])
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (content === "") {
            alert("Please write something...")
        } else if (community === "") {
            alert("Select a community from the drop down or create your own...")
        } else {
            setContent("");
            setCommunity("");
            fetch("/newPost", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: user.email,
                    content: content,
                    community: community
                })
            })
        }
    }

    return (
        <>
            <div className='post_container'>
                <form onSubmit={handleSubmit}>
                    <input className='post_content' placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} /> <br />
                    <div className='post_community'>
                        Community: <input className='community_input' placeholder="optional..." type="text" onChange={searchCommunities} />
                        <input className='post_button' type="submit" value={"Post"} /> <br />
                        {cleanedSearchedCommunities.map((AllCommunities, index) => {
                            return (
                                <>
                                    <button className="communities_dropdown" type="button" onClick={() => setCommunity(AllCommunities)}>{AllCommunities}</button>
                                </>
                            )
                        })}
                    </div>
                </form>
            </div>
            <br></br>
        </>
    )
}

export default newPost