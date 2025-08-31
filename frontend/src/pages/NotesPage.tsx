import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import { useNotes } from "../api/useNotes";
import NoteIcon from '@mui/icons-material/Note';
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

export default function NotesPage() {
  const { data, isLoading, isError } = useNotes({ archived: false });
  const hasNotes = data && data.length > 0;

  return (
    <section>
      <NoteForm />
      {isLoading && <p>Loading...</p>}
      {isError && <p>There was an error loading your notes.</p>}

      {!hasNotes && !isLoading && (
        <Box 
          sx={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            justifyContent: "center", 
            py: 6 
          }}
        >
          <NoteIcon sx={{ fontSize: 40, mb: 1 }} color='disabled' />
          <Typography variant="h6" color="text.secondary">No notes yet</Typography>
          <Typography variant="body2" color="text.secondary">Create your first note!</Typography>
        </Box>
      )}

      {hasNotes && (
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ py: 4 }}>
          {data!.map(n => (
            <Grid key={n.id} size={{ xs: 4, sm: 4, md: 4 }}>
              <NoteCard note={n} />
            </Grid>
          ))}
        </Grid>
      )}
    </section>
  );
}
