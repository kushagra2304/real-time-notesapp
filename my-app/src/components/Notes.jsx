import { useContext, useState } from "react";
import { NotesContext } from "../context/notesContext";
import { AuthContext } from "../context/authContext";

function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useContext(NotesContext);
  const { logout } = useContext(AuthContext);
  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [editingNote, setEditingNote] = useState(null);

  const handleAdd = () => {
    addNote(newNote.title, newNote.content);
    setNewNote({ title: "", content: "" });
  };

  return (
    <div>
      <button onClick={logout}>Logout</button>
      <h2>Notes</h2>
      <input
        placeholder="Title"
        onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
      />
      <input
        placeholder="Content"
        onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
      />
      <button onClick={handleAdd}>Add Note</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
            <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
            <button onClick={() => setEditingNote(note)}>Edit</button>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {editingNote && (
        <NoteEditor
          note={editingNote}
          onSave={updateNote}
          onClose={() => setEditingNote(null)}
        />
      )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;
