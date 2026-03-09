import React, { useState } from "react";

function Todo({ task, onDelete, onToggle, onEdit }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    onEdit(editText);
    setIsEditing(false);
  };

  return (
    <li>

      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
      />

      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span
            className={task.completed ? "completed" : ""}
            style={{ marginLeft: "10px" }}
          >
            {task.text}
          </span>

          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}

      <button onClick={onDelete}>Delete</button>

    </li>
  );
}

export default Todo;