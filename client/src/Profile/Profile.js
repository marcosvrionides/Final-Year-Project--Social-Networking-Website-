import React, { useState } from 'react'
import './Profile.css'
import { UserAuth } from '../Context/AuthContext'

function Profile() {

    const { user } = UserAuth();
    const [picture, setPicture] = useState(null);

    // Handles the event of the user selecting a picture
    const handleSelectPicture = () => {
        // Create an input element of type file
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        // When the file is changed, set the picture to the URL of the selected file, and call the cropImage function
        input.onchange = (e) => {
            const img = e.target.files[0];
            setPicture(URL.createObjectURL(img));
            cropImage(img);
        };
        // Open the file picker dialog
        input.click();
    }

    // Crops the image so that it is a square
    const cropImage = async (img) => {
        // Create a canvas to draw the image on
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        // Determine the dimensions of the square
        let width = img.width;
        let height = img.height;

        if (width > height) {
            width = height;
        } else {
            height = width;
        }

        // Set the canvas dimensions to the square dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw the image on the canvas
        context.drawImage(img, 0, 0, width, height);
        // Create a circular clip path, so that the image will be cropped to a circle
        context.arc(width / 2, height / 2, width / 2, 0, 2 * Math.PI);
        context.clip();
        context.drawImage(img, 0, 0, width, height);
        // Set the picture to the data URL of the canvas
        setPicture(canvas.toDataURL());
    }

    return (
        <>
            <div className='profile_container'>
                <button className='profile_picture' /*onClick={handleSelectPicture}*/>
                    {!picture && "+"}
                    {picture && <img src={picture} className='profile_picture' alt='user-img' />}
                </button><br />
                <hr style={{ width: "80%" }} />
                {user && <p>{user.displayName}</p>}
            </div>
        </>
    )
}

export default Profile