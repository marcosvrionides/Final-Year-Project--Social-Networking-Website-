import React, { useState } from "react"
import LazyLoadingMessages from "./LazyLoadingMessages.js";
import MyChats from "./MyChats";
import "./Messages.css";
import UserSearch from "../Search/UserSearch.js";
import MyGroupChats from "./MyGroupChats.js";

function ChatList() {

  const [uid, setUid] = useState();
  const [showChat, setShowChat] = useState(false);
  const chatWith = (uid) => {
    setUid(uid);
    if (uid) {
      setshowBackButton(true);
      setShowChat(true);
    } else {
      setshowBackButton(false)
      setShowChat(false);
    }
  }

  const handleSelectedUser = (user) => {
    chatWith(user.uid);
  }

  const [showBackButton, setshowBackButton] = useState(false);
  const handleBackButton = () => {
    setUid(null);
    chatWith(null);
  }

  return (
    <>
      <div className="messages_container">
        <UserSearch selectedUser={handleSelectedUser} />
        <a href="/new_group_chat"><button className="new_group_chat_button">+ Create group chat</button></a><br />
        <MyChats />
        <MyGroupChats />
        {showBackButton && <button className="back_button" onClick={() => handleBackButton()}>Close</button>}
        {showChat && <LazyLoadingMessages uid={uid} />}
      </div>
    </>
  )
}

export default ChatList