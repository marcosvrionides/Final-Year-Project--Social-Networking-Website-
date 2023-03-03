import React, { useState, useEffect } from "react";
import "./NewPost.css"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";

function NewPost() {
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

    var searchedCommunities = [];
    const [cleanedSearchedCommunities, setCleanedSearchedCommunities] = useState([]);
    const searchCommunities = (e) => {
        searchedCommunities = [];
        for (let i = 0; i < communities.length; i++) {
            if (communities[i].toLowerCase().includes((e.target.value).toLowerCase())) {
                searchedCommunities = [...searchedCommunities, communities[i]]
            }
        }
        setCleanedSearchedCommunities([]);
        for (let i = 0; i < searchedCommunities.length; i++) {
            setCleanedSearchedCommunities((cleanedSearchedCommunities) => [...cleanedSearchedCommunities, searchedCommunities[i]])
        }
    }

    const formData = new FormData();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (content === "") {
            alert("Please write something...")
        } else {
            formData.append("content", JSON.stringify({
                email: user.email,
                content: content,
                community: community
            }))
            fetch("/newPost", {
                method: "POST",
                body: formData
            })
            setContent("");
            setCommunity("");
            formData.delete("content");
            formData.delete("uploadedFile");
        }
    }

    const handleFileInput = (e) => {
        formData.append("uploadedFile", e.target.files[0]);
    }

    return (
        <>
            <div className='post_container'>
                <form onSubmit={handleSubmit}>
                    <input className='post_content' placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} /> <br />
                    <input type="file" onChange={handleFileInput} />
                    <div className='post_community'>
                        Community: <input className='community_input' placeholder="optional..." type="text" value={community} onChange={searchCommunities} />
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

export default NewPost
