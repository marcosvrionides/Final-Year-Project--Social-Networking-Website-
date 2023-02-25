import React, { useState } from "react"
import LazyLoadingMessages from "./LazyLoadingMessages.js";
import MyChats from "./MyChats";
import "./Messages.css";
import UserSearch from "../Search/UserSearch.js";

function ChatList() {

  const [email, setEmail] = useState();
  const [showChat, setShowChat] = useState(false);
  const chatWith = (email) => {
    setEmail(email);
    if (email) {
      setshowBackButton(true);
      setShowChat(true);
    } else {
      setshowBackButton(false)
      setShowChat(false);
    }
  }

  const [showMyChats, setShowMyChats] = useState(true);
  const handleSelectedUser = (user) => {
    setShowMyChats(false);
    chatWith(user.email);
  }

  const [showBackButton, setshowBackButton] = useState(false);
  const handleBackButton = () => {
    setEmail(null);
    chatWith(null);
    setShowMyChats(true);
  }

  return (
    <>
      <div className="messages_container">
        <UserSearch selectedUser={handleSelectedUser} />
        <a href="/new_group_chat"><button className="new_group_chat_button">+ Create group chat</button></a><br />
        {showMyChats && <MyChats />}
        {showBackButton && <button className="back_button" onClick={() => handleBackButton()}>back</button>}
        {showChat && <LazyLoadingMessages email={email} />}
      </div>
    </>
  )
}

export default ChatList