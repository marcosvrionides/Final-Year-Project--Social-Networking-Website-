import React, { useState, useRef, useEffect } from "react";
import { UserAuth } from "../Context/AuthContext";
import { getDatabase, ref, onChildAdded, onChildChanged } from "firebase/database";

function Messages(props) {

  const { user } = UserAuth();

  const [conversation, setConversation] = useState([]);
  const db = getDatabase();
  const messagesRef = ref(db, '/messages');
  const [updateMessages, setUpdateMessages] = useState();

  useEffect(() => {
    onChildAdded(messagesRef, (data) => {
      setConversation([]);
      const user1 = data.key.substring(0, Math.floor(data.key.length / 2));
      const user2 = data.key.substring(Math.floor(data.key.length / 2));
      if (((user1 === user.uid) && (user2 === props.uid)) || ((user2 === user.uid) && (user1 === props.uid))) {
        data.forEach(message => {
          setConversation((conversation) => [...conversation, message.val()])
        })
      }
    })
    onChildChanged(messagesRef, (data) => {
      setUpdateMessages(data)
    })
  }, [updateMessages]);


  const inputRef = useRef(null);
  const SendMessage = () => {
    if (inputRef.current.value !== "") {
      fetch("/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromUid: user.uid,
          fromDisplayName: user.displayName,
          to: props.uid,
          message: inputRef.current.value
        })
      })
      inputRef.current.value = ""
    }
  }

  const messagesContainerRef = useRef(null);

  useEffect(() => {
    messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
  }, [conversation])

  return (
    <>
      <div className="chat_container" ref={messagesContainerRef}>
        {conversation.map((AllMessages, index) => {
          if (AllMessages.fromUid === user.uid) {
            return (
              <>
                <div className="sent_message">
                  {AllMessages.message}
                </div>
              </>
            )
          } else {
            return (
              <>
                <div className="received_message">
                  <span style={{ fontSize: "12px", color: "grey" }}>{AllMessages.fromDisplayName}</span><br />
                  {AllMessages.message}
                </div>
              </>
            )
          }
        })}
      </div><br />
      <div className="send_message_input">
        <input className="message" ref={inputRef} placeholder="message..." onKeyDown={(e) => { if (e.key === 'Enter') { SendMessage() } }} /> <button className="send_button" onClick={SendMessage} >send</button >
      </div>
    </>
  )
}

export default Messages