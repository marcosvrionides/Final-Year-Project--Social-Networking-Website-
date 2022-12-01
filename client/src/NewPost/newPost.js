import React, { useState } from 'react'
import "./NewPost.css"

function newPost() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [community, setCommunity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setTitle("");
        setContent("");
        fetch("/newPost", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: localStorage.getItem("user"),
                content: content,
                community: community
            })
        })
    }

    return (
        <>
            <div className='post_container'>
                <form onSubmit={handleSubmit}>
                    <input className='post_content' placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} /> <br />
                    <div className='post_community'>
                        Community: <input className='community_input' placeholder="optional..." type="text" value={community} onChange={(e) => setCommunity(e.target.value)} />
                        <input className='post_button' type="submit" value={"Post"} />
                    </div>
                </form>
            </div>
            <br></br>
        </>
    )
}

export default newPost