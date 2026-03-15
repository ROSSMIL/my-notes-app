import React from "react";
import { connect } from "react-redux";
import { deleteNote } from "../../redux/actions/noteActions";
import styles from "./NoteItem.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const NoteItem = ({ note, deleteNote, setEditingNoteId }) => {
  return (
    <div className={styles.item}>
      <h3 className={styles.title}>{note.title}</h3>
      <p className={styles.content}>{note.content}</p>

      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={() => setEditingNoteId(note.id)}
        >
          Edit
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch) => ({
  deleteNote: (id) => dispatch(deleteNote(id)),
});

export default connect(null, mapDispatchToProps)(NoteItem);
