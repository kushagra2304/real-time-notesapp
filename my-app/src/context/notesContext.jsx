import { createContext, useState, useEffect } from "react";
import { api } from "../utils/api";
import { io } from "socket.io-client";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const socket = io("http://localhost:5000");

  const fetchNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();

    socket.on("note_created", fetchNotes);
    socket.on("note_updated", fetchNotes);
    socket.on("note_deleted", fetchNotes);

    return () => socket.disconnect();
  }, []);

  const addNote = async (title, content) => {
    await api.post("/notes", { title, content });
  };

  const updateNote = async (id, title, content) => {
    await api.put(`/notes/${id}`, { title, content });
  };

  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
};
