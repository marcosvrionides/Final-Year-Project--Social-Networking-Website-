import React, { useState } from 'react'

function newPost() {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        setTitle("")
        setContent("")
        fetch("/newPost", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: "vrionides2000@gmail.com",
                title: title,
                content: content
            })
        })
            .then(async (response) => await response.json())
            .then((json) => {
                console.log(json)
            });
    }

    return (
        <>
            <form onSubmit={handleSubmit}
                align='center'
                style={{
                    textAlign: "left",
                    margin: "auto",
                    width: "50%",
                    border: "3px solid black",
                    padding: "10px"
                }}>
                <label>Post title: <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} /> </label>
                <label>Post Content: <input type="text" value={content} onChange={(e) => setContent(e.target.value)} /> </label>
                <input type="submit" />
            </form>
            <br></br>
        </>
    )
}

export default newPost