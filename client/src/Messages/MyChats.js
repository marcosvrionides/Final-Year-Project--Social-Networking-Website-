import React, { useState, useEffect } from "react"
import database from '../firebase';
import { getDatabase, ref, onChildAdded, onChildChanged, onChildRemoved } from "firebase/database";
import Messages from "./Messages";
import { UserAuth } from "../Context/AuthContext";

function MyChats() {

    const {user} = UserAuth();
    const db = getDatabase();
    const messagesRef = ref(db, '/messages');
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        onChildAdded(messagesRef, (data) => {
            if ((data.val().from) === user.email) {
                setMessages((messages) => [...messages, data.val().to]);
            } else if ((data.val().to) === user.email) {
                setMessages((messages) => [...messages, data.val().from]);
            }
        })
    }, []);

    var cleanedMessages = []
    for (let i = 0; i < messages.length; i++) {
        if (!cleanedMessages.includes(messages[i])) {
            cleanedMessages = [messages[i], ...cleanedMessages]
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
            {showUsers && <>Messages:<br /></>}
            {!showUsers && <><button classNaame="back_button" onClick={() => handleClick({})}>back</button><br /></>}
            {cleanedMessages.map((item, index) => (
                <>
                    {showUsers && <><button className="user_list" key={index} onClick={() => handleClick({ item })}>{item}</button><br /></>}
                </>
            ))}
            {showChat && <Messages email={email} />}
        </>
    )
}

export default MyChats