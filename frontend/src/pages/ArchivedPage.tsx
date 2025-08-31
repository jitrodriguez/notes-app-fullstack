import NoteCard from "../components/NoteCard";
import { useNotes } from "../api/useNotes";
import Grid from "@mui/material/Grid";
import NoteIcon from '@mui/icons-material/Note';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CategoryFilterBar from "../components/CategoryFilterBar";
import { useState } from "react";

export default function ArchivedPage() {
  const [categoryIds, setCategoryIds] = useState<number[]>([]);
  const { data, isLoading, isError } = useNotes({ archived: true, categoryIds });
  const hasNotes = data && data.length > 0;

  return (
    <section>
      {isLoading && <p>Loading...</p>}
      {isError && <p>There was an error loading your notes.</p>}
      <CategoryFilterBar value={categoryIds} onChange={setCategoryIds} />
      <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ py: 4 }}>
          {data?.map(n => (
            <Grid key={n.id} size={{ xs: 4, sm: 4, md: 4 }}>
              <NoteCard note={n} />
            </Grid>
          ))}
        </Grid>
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
          <Typography variant="h6" color="text.secondary">No archived notes yet</Typography>
        </Box>
      )}
    </section>
  );
}
