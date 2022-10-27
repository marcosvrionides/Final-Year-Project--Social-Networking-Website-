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
                title: title,
                content: content,
                community: community
            })
        })
            .then(async (response) => await response.json())
            .then((json) => {
                console.log(json);
            });
    }

    return (
        <>
            <form onSubmit={handleSubmit}
                style={{
                    textAlign: "center",
                    margin: "auto",
                    width: "80%",
                    backgroundColor: "lightgray",
                    border: "3px solid black",
                    padding: "10px"
                }}>
                <label>Title: <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} /> </label>
                <label>Content: <input type="text" value={content} onChange={(e) => setContent(e.target.value)} /> </label>
                <label>Community: <input type="text" placeholder="optional" value={community} onChange={(e) => setCommunity(e.target.value)} /> </label>
                <input type="submit" value={"Post"}/>
            </form>
            <br></br>
        </>
    )
}

export default newPost