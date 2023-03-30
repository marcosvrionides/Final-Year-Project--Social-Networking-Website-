import React, { useState, useEffect } from "react";
import "./NewPost.css"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";

const NewPost = () => {

    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const storedDarkMode = localStorage.getItem('isDarkMode');
        setIsDarkMode(storedDarkMode === 'true');
    }, [])

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const { user } = UserAuth();

    const [content, setContent] = useState(""); //content inputed by user
    const [communitySelection, setCommunitySelection] = useState(""); //community selected by user
    const [communityInput, setCommunityInput] = useState(""); //community inputed by user
    const [charsLeft, setCharsLeft] = useState(200);

    const db = getDatabase();
    const communitiesRef = ref(db, '/communities');
    const [communities, setCommunities] = useState([]);

    useEffect(() => {
        setCharsLeft(200 - content.length)
    }, [content])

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
                displayName: user.displayName,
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
        const file = e.target.files[0];
        if (file.size > 1048576 * 240) {
            handleDeleteFile();
            alert("File too large. Max size 240MB.");
        } else {
            formData.append("uploadedFile", e.target.files[0]);
            setDeleteFileButton(true);
        }
    }

    return (
        <>
            <div className='post_container'>
                {user.emailVerified ? (
                    <>
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <input  className='post_content' placeholder="Say something..." type="text" maxLength={200} value={content} onChange={(e) => setContent(e.target.value)} />
                                <p style={{ fontSize: '0.75em', color: "grey", marginBottom: '1em' }}>{charsLeft}/200 Characters left</p>
                                <div style={{ display: 'flex', marginBottom: '0.5em' }}>
                                    <input className="file_input" id="file-input" type="file" onChange={handleFileInput} />
                                    {deleteFileButton && <button className="removeInputedFileButton" type="button" onClick={handleDeleteFile}>X</button>}
                                </div>
                                <div className='post_community'>
                                    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                                        <input className='community_input' placeholder="Add to a community?..." type="text" maxLength={60} value={communityInput} onChange={searchCommunities} />
                                        <input className='post_button' type="submit" value={"Post"}></input><br />
                                    </div>
                                    {communityInput.length > 0 && cleanedSearchedCommunities.map((AllCommunities, index) => {
                                        return (
                                            <div key={index}>
                                                <button className="communities_dropdown" type="button" onClick={() => setCommunitySelection(AllCommunities) & setCommunityInput(AllCommunities)}>{AllCommunities}</button>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </form>
                    </>
                ) : <strong>Please verify your email to make posts</strong>
                }
            </div>
        </>
    )

}

export default NewPost
