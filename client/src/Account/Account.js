import React from 'react';
import './Account.css';
import { useParams } from 'react-router-dom';

function Account() {
    const urlparams = useParams();
    console.log(urlparams)
    return (
        <div>Account</div>
    )
}

export default Account