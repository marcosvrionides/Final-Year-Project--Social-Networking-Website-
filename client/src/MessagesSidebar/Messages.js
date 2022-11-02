import React, { useState, useEffect } from "react";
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

  return (
    <>
      {getMessages(props.email)}
      <div>chat with, {props.email}</div> <br></br>
      {conversation.map((AllMessages, index) => {
        if (AllMessages.from === localStorage.getItem('user')) {
          return (
            <>
              <div style={{ backgroundColor: 'Green' }}>
                <div>{AllMessages.message}</div>
                <br></br>
              </div>
            </>
          )
        } else {
          return (
            <>
              <div style={{ backgroundColor: 'grey' }}>
                <div>{AllMessages.message}</div>
                <br></br>
              </div>
            </>
          )
        }
      })}
    </>
  )
}

export default Messages