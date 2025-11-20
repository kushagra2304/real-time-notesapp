export const socketHandler=(io)=>{
    io.on("connection",(socket)=>{
        console.log("USER CONNECTED")
        socket.on("join note",(noteId)=>{
            socket.join(noteId);
        });
        socket.on("edit_note", ({ noteId, content }) => {
        socket.to(noteId).emit("note_edit", { noteId, content });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
    })
}