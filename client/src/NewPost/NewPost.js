import React, { useState, useEffect } from "react";
import "./NewPost.css"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";

function NewPost() {
    const { user } = UserAuth();

    const [content, setContent] = useState(""); //content inputed by user
    const [communitySelection, setCommunitySelection] = useState(""); //community selected by user
    const [communityInput, setCommunityInput] = useState(""); //community inputed by user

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
        setCommunitySelection("");
        setCommunityInput(e.target.value);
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
            const formData = new FormData();
            formData.append("content", JSON.stringify({
                email: user.email,
                content: content,
                community: communitySelection
            }));
            if (document.getElementById("file-input").files[0]) {
                formData.append("uploadedFile", document.getElementById("file-input").files[0]);
            }
            fetch("/newPost", {
                method: "POST",
                body: formData
            })
                .then(() => {
                    setContent("");
                    setCommunitySelection("");
                    setCommunityInput("");
                    handleDeleteFile();
                })
                .catch((error) => {
                    console.log(error);
                });
        }
    }



    const handleDeleteFile = () => {
        setDeleteFileButton(false);
        document.getElementById("file-input").value = null; // clear the input value
        formData.delete("uploadedFile"); // remove the uploaded file from the form data
    }

    const [deleteFileButton, setDeleteFileButton] = useState(false);
    const handleFileInput = (e) => {
        formData.append("uploadedFile", e.target.files[0]);
        setDeleteFileButton(true);
    }

    return (
        <>
            <div className='post_container'>
                <form onSubmit={handleSubmit}>
                    <input className='post_content' placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} />
                    <div style={{marginBottom: '1.5%'}}>
                        {deleteFileButton && <button className="removeInputedFileButton" type="button" onClick={handleDeleteFile}>Delete</button>}
                        <input id="file-input" type="file" onChange={handleFileInput} />
                    </div>
                    <div className='post_community'>
                        Community: <input className='community_input' placeholder="optional..." type="text" value={communityInput} onChange={searchCommunities} />
                        <input className='post_button' type="submit" value={"Post"} /> <br />
                        {communityInput.length>0 && cleanedSearchedCommunities.map((AllCommunities, index) => {
                            return (
                                <div key={index}>
                                    <button className="communities_dropdown" type="button" onClick={() => setCommunitySelection(AllCommunities) & setCommunityInput(AllCommunities)}>{AllCommunities}</button>
                                </div>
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
