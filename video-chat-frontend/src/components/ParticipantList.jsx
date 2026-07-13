// This component is also a UI component. 
// It doesn't connect to Socket.IO or WebRTC. 
// It simply displays the list of participants based on the data it receives from its parent.

import React from "react";
import "../styles/ParticipantList.css";
                        //The parent component passes these props to the ParticipantList component: participants, activeParticipant, localUser, showParticipants
const ParticipantList = ({participants,activeParticipant,localUser,showParticipants }) => {
  const getInitials = (name) => { // it takes name as input from the participant object and returns the initials of the participant's name. It splits the name by space, takes the first letter of each word, joins them together, converts to uppercase, and slices to get the first two letters.
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };
  return (
    <div className={`participants-panel ${showParticipants ? 'show' : ''}`}>
      <h3>Participants ({participants.length})</h3>
      <div className="participants-list">
        {/* participants list */}
        {participants.map((participant) => (// loops through the participants array 
          <div
            key={participant.id} // each participant gets a unique key 
            className={`participant-item ${participant.id === activeParticipant ? "active-speaker" : "" }`}// This usually highlights the person who is speaking.

          >
            <div className="participant-avatar">
              {getInitials(participant.username)}
            </div>
            <div className="participant-info">
              <div className="participant-name">
                {participant.username}
                {participant.id === localUser?.id && " (You)"}
                {participant.isHost && <span className="host-badge">Host</span>}
              </div>
              <div className="participant-status">
                {participant.isAudioMuted && (
                  <span className="status-indicator">
                    <span className="material-symbols-outlined">mic_off</span>
                  </span>
                )}
                {participant.isVideoOff && (
                  <span className="status-indicator">
                    <span className="material-symbols-outlined">
                      videocam_off
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParticipantList;
