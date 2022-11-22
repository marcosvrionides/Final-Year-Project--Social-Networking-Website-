import React, { useState } from 'react'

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
            <div className='main_container'>
                <form className='post_form' onSubmit={handleSubmit}>
                    <input className='post_content_input' placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} /> <br />
                    <input placeholder="community" type="text" value={community} onChange={(e) => setCommunity(e.target.value)} />
                    <input type="submit" value={"Post"} />
                </form>
            </div>
            <br></br>
        </>
    )
}

export default newPost