import React from 'react';
import './Account.css';
import { useParams } from 'react-router-dom';

function Account() {
    const urlparams = useParams();
    
    return (
        <div>{urlparams.userID}</div>
    )
}

export default Account