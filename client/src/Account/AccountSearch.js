import React, { useState, useEffect } from "react"
import { getDatabase, ref, onChildAdded } from "firebase/database";

function AccountSearch() {

    const db = getDatabase();
    const usersRef = ref(db, '/users');
    const [users, setUsers] = useState([]);
    const [searchedUsers, setSearchedUsers] = useState([]);

    useEffect(() => {
        onChildAdded(usersRef, (data) => {
            setUsers((users) => [...users, data.val()]);
        })
    }, []);

    const searchUsers = (e) => {
        if (e.target.value.length > 0) {
            setSearchedUsers([]);
            for (let i = 0; i < users.length; i++) {
                if ((users[i].displayName.toLowerCase() || users[i].email.toLowerCase()).includes((e.target.value).toLowerCase())) {
                    setSearchedUsers((searchedUsers) => [...searchedUsers, users[i]])
                }
            }
        } else {
            setSearchedUsers([]);
        }
    }

    return (
        <>
            <input className='accounts_search_bar' placeholder='Search users...' onChange={searchUsers} />
            {searchedUsers.length > 0 &&
                <div className="searched_accounts">
                    <strong>Search:</strong>
                    {searchedUsers.map((user, index) => {
                        const url = '/account/'.concat(user.uid)
                        return (
                            <><a key={index} href={url}><button className="searched_accounts_buttons">{user.displayName}</button></a><br /></>
                        )
                    })}
                </div>
            }
        </>
    )
}

export default AccountSearch