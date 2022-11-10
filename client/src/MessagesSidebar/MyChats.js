import React, { useState, useEffect } from "react"
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import Messages from "./Messages";

function MyChats() {

    const db = getDatabase();
    const messagesRef = ref(db, '/messages');
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        onChildAdded(messagesRef, (data) => {
            if ((data.val().from || data.val().to) === localStorage.getItem("user")) {
                setMessages((messages) => [...messages, data.val().to]);
            }
        })
    }, []);

    var cleanedMessages = []
    for (let i = 0; i < messages.length; i++) {
        if (i % 2) {
            cleanedMessages = [messages[i], ...cleanedMessages]
        }
    }

    const [email, setEmail] = useState();
    const [showChat, setShowChat] = useState(false);
    const handleClick = (chatWith) => {
        setShowChat(current => !current);
        setEmail(chatWith.item);
    }

    return (
        <>
            <div>MyChats</div>
            {cleanedMessages.map((item, index) => (
                <>
                    <button key={index} onClick={() => handleClick({ item })}>{item}</button><br />
                </>
            ))}
            {showChat && <Messages email={email} />}
        </>
    )
}

export default MyChats