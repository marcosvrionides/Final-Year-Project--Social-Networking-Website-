import React, { useState, useRef, useEffect } from "react";
import { UserAuth } from "../Context/AuthContext";
import { getDatabase, ref, onChildAdded } from "firebase/database";

function Messages(props) {

  const { user } = UserAuth();

  const [conversation, setConversation] = useState([]);
  const db = getDatabase();
  const messagesRef = ref(db, '/messages');

  useEffect(() => {
    onChildAdded(messagesRef, (data) => {
      if (((data.val().from) === user.email) && ((data.val().to) === props.email)) {
        setConversation((conversation) => [...conversation, data.val()]);
      } else if (((data.val().to) === user.email) && ((data.val().from) === props.email)) {
        setConversation((conversation) => [...conversation, data.val()]);
      }
    })
  }, []);

  const inputRef = useRef(null);
  const SendMessage = () => {
    if (inputRef.current.value !== "") {
      fetch("/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: user.email,
          to: props.email,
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
      {props.email}
      <div className="chat_container" ref={messagesContainerRef}>
        {conversation.map((AllMessages, index) => {
          if (AllMessages.from === user.email) {
            return (
              <>
                <div className="sent_message">
                  <div>{AllMessages.message}</div>
                </div>
              </>
            )
          } else {
            return (
              <>
                <div className="received_message">
                  <div>{AllMessages.message}</div>
                </div>
              </>
            )
          }
        })}
      </div><br />
      <div className="send_message_input">
        <input className="message" ref={inputRef} placeholder="message..." onKeyDown={(e) => {if (e.key === 'Enter') {SendMessage()}}} /> <button className="send_button" onClick={SendMessage} >send</button >
      </div>
    </>
  )
}

export default Messages