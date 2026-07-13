// This component is only responsible for the UI where the user can:

// 1.Join an existing room.
// 2.Create a new room.
// Enter a username.

import React, { useState } from 'react';
import '../styles/RoomJoin.css';

const RoomJoin = ({ onJoinRoom, onCreateRoom }) => {
    const [roomId, setRoomId] = useState('');//Stores the Room ID entered by the user.
    const [username, setUsername] = useState('');//Stores the Room ID entered by the user.
    const [isCreating, setIsCreating] = useState(false);//false → Join Room mode.
                                                        //true → Create Room mode.

    const handleSubmit = (e) => {//Runs when the user clicks Join Room or Create Room.
        e.preventDefault();
        const finalUsername = username.trim() || `User_${Math.floor(Math.random() * 1000)}`;//Removes extra spaces.
        
        if (isCreating) {// if u r creating any room, then run this block but if u r joining any room, then run the else block.
            console.log('Creating room with username:', finalUsername);
            onCreateRoom(finalUsername);
        } else {
            const finalRoomId = roomId.trim();
            if (!finalRoomId) {// if aftr trimming the roomId is empty, then run this block.
                alert('Please enter a Room ID to join');
                return;
            }
            console.log('Joining room:', { roomId: finalRoomId, username: finalUsername });
            onJoinRoom(finalRoomId, finalUsername);
        }
    };

    return (
        <div className="room-join-container">
            <div className="room-join-card">
                <h2>{isCreating ? 'Create Room' : 'Join Room'}</h2>
                <form onSubmit={handleSubmit}>
                    {!isCreating && (
                        <div className="input-group">
                            <label htmlFor="room-id">Room ID</label>
                            <input
                                id="room-id"
                                type="text"
                                value={roomId}
                                onChange={(e) => setRoomId(e.target.value)}
                                placeholder="Enter Room ID"
                                required={!isCreating}
                            />
                        </div>
                    )}
                    <div className="input-group">
                        <label htmlFor="username">Username (optional)</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>
                    <button type="submit" className="brutalist-button">
                        {isCreating ? 'Create Room' : 'Join Room'}// If isCreating is true, the button displays Create Room.If isCreating is false, the button displays Join Room.
                    </button>
                </form>
                <button 
                    className="toggle-mode brutalist-button" 
                    onClick={() => setIsCreating(!isCreating)}
                >
                    {isCreating ? 'Join Existing Room' : 'Create New Room'}
                </button>
            </div>
        </div>
    );
};

export default RoomJoin; 