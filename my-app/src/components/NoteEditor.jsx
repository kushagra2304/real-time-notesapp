import React, { useState } from "react";

function NoteEditor({ note, onSave, onClose }) {
  const [editedNote, setEditedNote] = useState({
    title: note.title,
    content: note.content,
  });

  const handleSave = () => {
    onSave(note.id, editedNote.title, editedNote.content);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        padding: "20px",
        backgroundColor: "white",
        border: "1px solid #ccc",
        borderRadius: "10px",
        zIndex: 999,
      }}
    >
      <h3>Edit Note</h3>
      <input
        value={editedNote.title}
        onChange={(e) =>
          setEditedNote({ ...editedNote, title: e.target.value })
        }
        placeholder="Title"
      />
      <textarea
        value={editedNote.content}
        onChange={(e) =>
          setEditedNote({ ...editedNote, content: e.target.value })
        }
        placeholder="Content"
      ></textarea>
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleSave} style={{ marginRight: "10px" }}>
          Save
        </button>
        <button onClick={onClose} style={{ backgroundColor: "lightgray" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default NoteEditor;
