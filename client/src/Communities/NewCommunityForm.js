import React, { useRef } from "react";
import "./Communities.css"
import { UserAuth } from "../Context/AuthContext";
import { useNavigate } from 'react-router-dom'

function NewCommunityForm() {
    const { user } = UserAuth();
    const navigate = useNavigate()

    const communityName = useRef(null);
    const communityDescription = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("/createCommuntiy", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: communityName.current.value,
                description: communityDescription.current.value,
                creator: user.email
            })
        })
        e.target.reset();
        navigate('/home');
    }

    return (
        <>
            <h1>Create a new community</h1>
            <form className='new_community_form' onSubmit={handleSubmit}>

                <div className='form_element'>
                    <label style={{ color: 'white', marginRight: '1em' }} htmlFor='community_name_input'>Community name:</label>
                    <input ref={communityName} id='community_name_input' type={'text'} placeholder='community name...'></input>
                </div>

                <div className='form_element'>
                    <label style={{ color: 'white', marginRight: '1em' }} htmlFor='community_description_input'>Descriprion:</label>
                    <input ref={communityDescription} id='community_description_input' type={'text'} placeholder='description...'></input>
                </div>

                <div className='form_element'>Created by: {user.email}</div>

                <div className='submit_form_button' align='right'><input type={'submit'} /></div>
            </form>
        </>
    )
}

export default NewCommunityForm