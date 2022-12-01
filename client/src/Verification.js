import React from 'react'
import { useParams } from 'react-router-dom'
import "./App.css"

function Verification() {
    const urlparams = useParams();
    fetch("/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: urlparams.email
        })
      })

    return (
        <>
            <div className='verification_screen'>
                <h1>Hello {urlparams.email}</h1>
                <h2>Your email is now verified!</h2>
                <h3>Click the button bellow to go your feed</h3>
                <button><a href='/home'>Click me!</a></button>
            </div>
        </>
    )
}

export default Verification