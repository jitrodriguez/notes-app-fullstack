import { useState } from "react";
import { Stack, TextField, Button, Paper } from "@mui/material";
import { useCreateNote } from "../api/useNotes";

export default function NoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const create = useCreateNote();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    create.mutate({ title: title.trim(), content: content.trim() }, {
      onSuccess: () => { setTitle(""); setContent(""); }
    });
  };

  return (
    <Paper component="form" onSubmit={submit} sx={{ p: 2, mb: 2 }}>
      <Stack spacing={1.5}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          size="small"
        />
        <TextField
          label="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          multiline minRows={3}
        />
        <Button type="submit" variant="text" disabled={create.isPending} color='info'>
          {create.isPending ? "Creando..." : "Create note"}
        </Button>
      </Stack>
    </Paper>
  );
}
