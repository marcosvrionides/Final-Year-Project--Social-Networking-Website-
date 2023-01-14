import React, { useState, useRef, useEffect } from "react";
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";

function Messages(props) {
  const db = getDatabase();
  const messagesRef = ref(db, '/messages');
  const [conversation, setConversation] = useState([]);

  const getMessages = (to) => {
    const from = localStorage.getItem('user');
    const url = "from=" + from + "&to=" + to;
    fetch("/getMessages?" + url)
      .then(Response => Response.json())
      .then((Response) => { setConversation(Response) });
  }

  const inputRef = useRef(null);
  const SendMessage = () => {
    if (inputRef.current.value != "") {
      fetch("/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: localStorage.getItem("user"),
          to: props.email,
          message: inputRef.current.value
        })
      })
    }
  }

  return (
    <>
      {getMessages(props.email)}
      {props.email}
      <div className="chat_container">
        {conversation.map((AllMessages, index) => {
          if (AllMessages.from === localStorage.getItem('user')) {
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
        <input className="message" ref={inputRef} placeholder="message..." /> <button onClick={SendMessage} >send</button>
      </div>
    </>
  )
}

export default Messages