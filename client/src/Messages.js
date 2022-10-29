import React, { useState, useEffect } from "react"
import database from './firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function Messages() {
  const db = getDatabase();
  const usersRef = ref(db, '/users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    onChildAdded(usersRef, (data) => {
      setUsers((users) => [...users, data.val().full_name]);
    })
  }, []);
  var searchedUsers = [];
  const [cleanedSearchedUsers, setCleanedSearchedUsers] = useState([]);
  const searchUsers = (e) => {
    searchedUsers = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].toLowerCase().includes(e.target.value)) {
        searchedUsers = [...searchedUsers, users[i]]
      }
    }
    setCleanedSearchedUsers([]);
    for (let i = 0; i < searchedUsers.length; i++) {
      if (i % 2) {
        setCleanedSearchedUsers((cleanedSearchedUsers) => [searchedUsers[i], ...cleanedSearchedUsers])
      }
    }
  }
  return (
    <>
      <input placeholder="Search..." onChange={searchUsers} />
      <ul>
        {cleanedSearchedUsers.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  )
}

export default Messages