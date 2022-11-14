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
            <form onSubmit={handleSubmit}
                style={{
                    width: "100%",
                    backgroundColor: "lightgray",
                    border: "0.2em solid black",
                    padding: "1em"
                }}>
                <input style={{ width: '100%' }} placeholder="Say something..." type="text" value={content} onChange={(e) => setContent(e.target.value)} /> <br />
                <input placeholder="community" type="text" value={community} onChange={(e) => setCommunity(e.target.value)} />
                <input type="submit" value={"Post"} />
            </form>
            <br></br>
        </>
    )
}

export default newPost