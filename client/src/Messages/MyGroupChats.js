import React, { useState, useEffect } from "react";
import { getDatabase, ref, onChildAdded, onValue } from "firebase/database";
import LazyLoadingGroupMessages from "./LazyLoadingGroupMessages";
import { UserAuth } from "../Context/AuthContext";

function MyGroupChats({ showMyChats }) {
    const { user } = UserAuth();
    const db = getDatabase();
    const messagesRef = ref(db, '/messages');
    const groupChatsRef = ref(db, '/groupChats');
    const [groupChats, setGroupChats] = useState([])
    const [messages, setMessages] = useState([]);
    const [cleanedMessages, setCleanedMessages] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        if (user != null) {
            onValue(groupChatsRef, (snapshot) => {
                const chats = snapshot.val();
                const userChats = [];
                for (const chat in chats) {
                    for (const member of chats[chat].users) {
                        if (member.uid === user.uid) {
                            userChats.push({ id: chat, name: chats[chat].name });
                            break;
                        }
                    }
                }
                setGroupChats(userChats);
            });
        }
    }, [user]);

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

    useEffect(() => {
        let cleanedMessages = [];
        for (let i = 0; i < messages.length; i++) {
            if (!cleanedMessages.includes(messages[i])) {
                cleanedMessages = [messages[i], ...cleanedMessages];
            }
        }
        setCleanedMessages(cleanedMessages);
    }, [messages])

    const [groupID, setGroupID] = useState();
    const [showChat, setShowChat] = useState(false);
    const [showUsers, setShowUsers] = useState(true);
    const handleClick = (id) => {
        if (!(id.length > 0)) {
            showMyChats(true)
        } else {
            showMyChats(false);
        }
        setShowChat(current => !current);
        setGroupID(id);
        setShowUsers(current => !current);
    }

    return (
        <>
            Group Chats<br />
            {showUsers ?
                <>
                    {groupChats.map((chat) => (
                        <div key={chat.id}>
                            <button className="user_list" onClick={() => handleClick(chat.id)}>{chat.name}</button><br />
                        </div>
                    ))}
                </>
                : <button className="back_button" onClick={() => handleClick({})}>Close</button>
            }
            {showChat && <LazyLoadingGroupMessages groupID={groupID} />}
        </>
    )
}

export default MyGroupChats