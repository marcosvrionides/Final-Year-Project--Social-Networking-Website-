import React, { useRef, useState, useEffect } from "react";
import "./Messages.css"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import { UserAuth } from "../Context/AuthContext";
import { useNavigate } from 'react-router-dom'

function NewGroupChatForm() {
    const { user } = UserAuth();
    const navigate = useNavigate()
    const db = getDatabase();
    const usersRef = ref(db, '/users');

    const groupName = useRef(null);
    const [usersInGroup, setUsersInGroup] = useState([]);
    const [searchedUsers, setSearchedUsers] = useState([]);
    const [users, setUsers] = useState([]);


    useEffect(() => {
        onChildAdded(usersRef, (data) => {
            setUsers((users) => [...users, { displayName: data.val().displayName, userID: data.val().uid, email: data.val().email }]);
        })
    }, []);

    const searchUsers = (e) => {
        setSearchedUsers([]);
        if (e.target.value.length > 0) {
            for (let i = 0; i < users.length; i++) {
                if (users[i].email.toLowerCase().includes((e.target.value).toLowerCase())) {
                    setSearchedUsers((searchedUsers) => [...searchedUsers, users[i]])
                }
            }
        } else {
            setSearchedUsers([])
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (groupName && usersInGroup) {
            fetch("/createGroup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: groupName.current.value,
                    creator: user.displayName,
                    users: usersInGroup
                })
            })
            e.target.reset();
            navigate('/home');
        } else {
            alert('error')
        }
    }

    const handleSelectUser = (user) => {
        if (usersInGroup.includes(user.userID)) {
            alert('user is already in group');
        } else {
            setUsersInGroup([...usersInGroup, user.userID])
        }
    }

    console.log(usersInGroup)

    return (
        <>
            <form className='new_group_chat_form' onSubmit={handleSubmit}>
                <h1>Create a new group</h1>
                <div className='form_element'>
                    <label style={{ marginRight: '1em' }} htmlFor='group_name_input'>Group name:</label>
                    <input ref={groupName} id='group_name_input' type={'text'} placeholder='group name...'></input>
                </div>
                <div className="form_element">
                    <label style={{ marginRight: '1em' }}>Add people:</label>
                    <input onChange={searchUsers}></input><br />
                    {searchedUsers && searchedUsers.map((item, index) => (
                        <>
                            <button type="button" className="searched_users_list" key={index} onClick={() => handleSelectUser(item)}>{item.email}</button>
                            {usersInGroup.includes(item.userID) && <> Added</>}
                            <br />
                        </>
                    ))}
                </div>
                <div className='form_element'>Created by: {user.email}</div>
                <div className='submit_form_button' align='right'><input type={'submit'} /></div>
            </form>
        </>
    )
}

export default NewGroupChatForm