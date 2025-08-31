import ArchiveIcon from "@mui/icons-material/Archive";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import UnarchiveIcon from "@mui/icons-material/Unarchive";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { useArchiveNote, useDeleteNote, useUnarchiveNote, useUpdateNote } from "../api/useNotes";
import type { Note } from "../lib/types";
import CategoriesChips from "./CategoriesChip";

export default function NoteCard({ note }: { note: Note }) {
  const archive = useArchiveNote();
  const unarchive = useUnarchiveNote();
  const del = useDeleteNote();
  const update = useUpdateNote();

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        {editing ? (
          <Stack spacing={1}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ fontSize: 18, padding: 6, borderRadius: 6 }}
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ fontSize: 16, padding: 6, minHeight: 80, borderRadius: 6 }}
            />
          </Stack>
        ) : (
          <>
            <Typography variant="h6" gutterBottom>{note.title}</Typography>
            <Typography whiteSpace="pre-wrap">{note.content}</Typography>
          </>
        )}
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
          Actualizado: {new Date(note.updatedAt).toLocaleString()}
        </Typography>
      </CardContent>
      <CardActions>
        {editing ? (
          <>
            <IconButton
              aria-label="Save"
              onClick={() => update.mutate({ id: note.id, title, content }, { onSuccess: () => setEditing(false) })}
              disabled={update.isPending}
            >
              <SaveIcon />
            </IconButton>
            <IconButton aria-label="Cancel" onClick={() => { setEditing(false); setTitle(note.title); setContent(note.content); }}>
              <CloseIcon />
            </IconButton>
          </>
        ) : (
          <>
            {!note.archived ? (
              <IconButton aria-label="Archive" onClick={() => archive.mutate(note.id)}>
                <ArchiveIcon />
              </IconButton>
            ) : (
              <IconButton aria-label="Unarchive" onClick={() => unarchive.mutate(note.id)}>
                <UnarchiveIcon />
              </IconButton>
            )}
            <IconButton aria-label="Edit" onClick={() => setEditing(true)}>
              <EditIcon />
            </IconButton>
            <IconButton aria-label="Delete" onClick={() => del.mutate(note.id)}>
              <DeleteIcon />
            </IconButton>
          </>
        )}
        <CategoriesChips noteId={note.id} categories={(note as any).categories ?? []} />
      </CardActions>
    </Card>
  );
}
