import React, { useState, useRef } from 'react'
import './Profile.css'

function Profile() {

    const [picture, setPicture] = useState(null);
    const imageRef = useRef(null);

    const handleSelectPicture = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const img = e.target.files[0];
            setPicture(URL.createObjectURL(img));
            cropImage(img);
        };
        input.click();
    }

    const cropImage = async (img) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        let width = img.width;
        let height = img.height;

        if (width > height) {
            width = height;
        } else {
            height = width;
        }

        canvas.width = width;
        canvas.height = height;

        context.drawImage(img, 0, 0, width, height);
        context.arc(width / 2, height / 2, width / 2, 0, 2 * Math.PI);
        context.clip();
        context.drawImage(img, 0, 0, width, height);
        setPicture(canvas.toDataURL());
    }

    return (
        <>
            <div className='profile_container'>
                <button className='profile_picture' onClick={handleSelectPicture}>
                    {!picture && "+"}
                    {picture && <img ref={imageRef} src={picture} className='profile_picture' alt='user-img' />}
                </button><br />
                {localStorage.getItem('user')}
                <hr style={{ width: "80%" }} />
            </div>
        </>
    )
}

export default Profile