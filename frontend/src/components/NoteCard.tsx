import { useState } from "react";
import type { Note } from "../lib/types";
import { useArchiveNote, useDeleteNote, useUnarchiveNote, useUpdateNote } from "../api/useNotes";

export default function NoteCard({ note }: { note: Note }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const update = useUpdateNote();
  const archive = useArchiveNote();
  const unarchive = useUnarchiveNote();
  const del = useDeleteNote();

  const save = () => {
    update.mutate({ id: note.id, title, content }, { onSuccess: () => setEditing(false) });
  };

  return (
    <article aria-live="polite">
      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} />
          <div>
            <button onClick={save} disabled={update.isPending}>
              {update.isPending ? "Saving..." : "Save"}
            </button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3 style={{ margin: "0 0 4px" }}>{note.title}</h3>
          <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{note.content}</p>
          <div>
            {!note.archived ? (
              <button onClick={() => archive.mutate(note.id)}>Archive</button>
            ) : (
              <button onClick={() => unarchive.mutate(note.id)}>Unarchive</button>
            )}
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => del.mutate(note.id)}>Delete</button>
          </div>
        </>
      )}
      <small style={{ opacity: 0.6 }}>
        Updated: {new Date(note.updatedAt).toLocaleString()}
      </small>
    </article>
  );
}