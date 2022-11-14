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
      <div style={{ border: '0.2em solid black' }}>
        {conversation.map((AllMessages, index) => {
          if (AllMessages.from === localStorage.getItem('user')) {
            return (
              <>
                <div style={{ backgroundColor: '#84DE02', textAlign: 'right', margin: '0.3em', padding: '1em' }}>
                  <div>{AllMessages.message}</div>
                </div>
              </>
            )
          } else {
            return (
              <>
                <div style={{ backgroundColor: '#7CB9E8', margin: '0.3em', padding: '1em' }}>
                  <div>{AllMessages.message}</div>
                </div>
              </>
            )
          }
        })}
        <div style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          border: "0.1em solid black",
          margin: "0.3em"
        }}>
          <input ref={inputRef} placeholder="message..." style={{ flexGrow: "3", border: "0em" }} /> <button onClick={SendMessage} style={{ flexGrow: "1", border: "0em" }}>send</button>
        </div>
      </div>
    </>
  )
}

export default Messages