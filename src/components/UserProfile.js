import React, { useState } from 'react';

function UserProfile({ userName, onNameChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(userName);

  const handleSave = () => {
    if (inputValue.trim()) {
      onNameChange(inputValue.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setInputValue(userName);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="user-profile">
      <div className="avatar">
        {userName.charAt(0).toUpperCase()}
      </div>
      {isEditing ? (
        <div className="edit-name">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="edit-actions">
            <button className="btn btn-save" onClick={handleSave}>
              Salva
            </button>
            <button className="btn btn-cancel" onClick={handleCancel}>
              Annulla
            </button>
          </div>
        </div>
      ) : (
        <div className="display-name">
          <h3>Ciao, {userName}!</h3>
          <button
            className="btn btn-edit"
            onClick={() => setIsEditing(true)}
          >
            Modifica Nome
          </button>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
