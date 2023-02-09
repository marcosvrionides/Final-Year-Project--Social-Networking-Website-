import React, { useState, useEffect, useCallback } from "react"
import { getDatabase, ref, onChildAdded } from "firebase/database";
import Messages from "./Messages";
import { UserAuth } from "../Context/AuthContext";

function MyChats() {

    const { user } = UserAuth();
    const db = getDatabase();
    const messagesRef = ref(db, '/messages');
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        if (user != null) {
            onChildAdded(messagesRef, (data) => {
                if ((data.val().from) === user.email) {
                    setMessages((messages) => [...messages, data.val().to]);
                } else if ((data.val().to) === user.email) {
                    setMessages((messages) => [...messages, data.val().from]);
                }
            })
        }

    }, [user]);

    const [cleanedMessages, setCleanedMessages] = useState([]);
    useEffect(() => {
        let i = 0;
        if (!cleanedMessages.includes(messages[i]) && messages.length > 0) {
            setCleanedMessages((cleanedMessages) => [messages[i], ...cleanedMessages]);
        }
        i++;
    }, [messages])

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
            {!showUsers && <><button classNaame="back_button" onClick={() => handleClick({})}>back</button><br /></>}
            {showUsers && cleanedMessages.map((item, index) => (
                <>
                    <button className="user_list" key={index} onClick={() => handleClick({ item })}>{item}</button><br />
                </>
            ))}
            {showChat && <Messages email={email} />}
        </>
    )
}

export default MyChats