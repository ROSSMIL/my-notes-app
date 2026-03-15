import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { addNote, updateNote } from "../../redux/actions/noteActions";
import styles from "./NoteForm.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const NoteForm = ({ addNote, updateNote, editingNote, setEditingNoteId }) => {
  const [note, setNote] = useState({ title: "", content: "" });

  useEffect(() => {
    if (editingNote) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNote({ title: editingNote.title, content: editingNote.content });
    } else {
      setNote({ title: "", content: "" });
    }
  }, [editingNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNote((prev) => ({ ...prev, [name]: value }));
  };

  const handleInvalid = (e) => {
    e.target.setCustomValidity("This field is required.");
  };

  const handleInput = (e) => {
    e.target.setCustomValidity("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingNote) {
      updateNote(editingNote.id, note);
      setEditingNoteId(null);
    } else {
      addNote({ ...note, id: Date.now() });
    }
    setNote({ title: "", content: "" });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        name="title"
        value={note.title}
        onChange={handleChange}
        onInvalid={handleInvalid}
        onInput={handleInput}
        placeholder="Title"
        required
      />
      <textarea
        className={styles.textarea}
        name="content"
        value={note.content}
        onChange={handleChange}
        onInvalid={handleInvalid}
        onInput={handleInput}
        placeholder="Content"
        required
      />
      <button className={styles.button} type="submit">
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
};

const mapStateToProps = (state, ownProps) => ({
  editingNote: state.notes.items.find((n) => n.id === ownProps.editingNoteId),
});

const mapDispatchToProps = (dispatch) => ({
  addNote: (note) => dispatch(addNote(note)),
  updateNote: (id, note) => dispatch(updateNote(id, note)),
});

export default connect(mapStateToProps, mapDispatchToProps)(NoteForm);
