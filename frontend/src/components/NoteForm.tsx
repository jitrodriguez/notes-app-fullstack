import { useState } from "react";
import { useCreateNote } from "../api/useNotes";

export default function NoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const create = useCreateNote();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    create.mutate(
      { title: title.trim(), content: content.trim() },
      { onSuccess: () => { setTitle(""); setContent(""); } }
    );
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Title"
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        aria-label="Content"
      />
      <button type="submit" disabled={create.isPending}>
        {create.isPending ? "Creating..." : "Create Note"}
      </button>
    </form>
  );
}
