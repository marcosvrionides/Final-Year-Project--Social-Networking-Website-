import React, { useState, useEffect } from "react"
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import Messages from "./Messages.js";
import MyChats from "./MyChats";
import "./Messages.css";

function ChatList() {
  const db = getDatabase();
  const usersRef = ref(db, '/users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    onChildAdded(usersRef, (data) => {
      setUsers((users) => [...users, data.val().email]);
    })
  }, []);

  var searchedUsers = [];
  const [cleanedSearchedUsers, setCleanedSearchedUsers] = useState([]);
  const [showMyChats, setShowMyChats] = useState(true);
  const searchUsers = (e) => {
    setShowMyChats(false);
    searchedUsers = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].toLowerCase().includes((e.target.value).toLowerCase())) {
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

  const [email, setEmail] = useState();
  const [showChat, setShowChat] = useState(false);
  const [showUsers, setShowUsers] = useState(true);
  const handleClick = (chatWith) => {
    setShowChat(current => !current);
    setEmail(chatWith.item);
    setShowUsers(current => !current);
  }

  return (
    <>
      <div className="messages_container">
        <input className="search_bar" placeholder="Search users..." onChange={searchUsers} /><br />
        {showMyChats && <MyChats />}
        {!showUsers && <><button classNaame="back_button" onClick={() => handleClick({})}>back</button><br /></>}
        {cleanedSearchedUsers.map((item, index) => (
          <>
            {showUsers && <><button className="user_list" key={index} onClick={() => handleClick({ item })}>{item}</button><br /></>}
          </>
        ))}
        {showChat && <Messages email={email} />}
      </div>
    </>
  )
}

export default ChatList