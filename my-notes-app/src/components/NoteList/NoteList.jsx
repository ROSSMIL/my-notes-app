import React, { useState } from "react";
import { connect } from "react-redux";
import NoteItem from "../NoteItem/NoteItem";
import NoteForm from "../NoteForm/NoteForm";
import styles from "./NoteList.module.css";

// eslint-disable-next-line react-refresh/only-export-components
const NoteList = ({ notes = [] }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);

  return (
    <div className={styles.noteList}>
      <NoteForm
        editingNoteId={editingNoteId}
        setEditingNoteId={setEditingNoteId}
      />

      <div className={styles.itemsContainer}>
        {notes.length > 0 ? (
          notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              setEditingNoteId={setEditingNoteId}
            />
          ))
        ) : (
          <p>No notes available. Start by adding one!</p>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  notes: state.notes.items || [],
});

export default connect(mapStateToProps)(NoteList);
