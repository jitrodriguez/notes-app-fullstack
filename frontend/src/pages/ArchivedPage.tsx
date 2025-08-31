import NoteCard from "../components/NoteCard";
import { useNotes } from "../api/useNotes";
import Grid from "@mui/material/Grid";

export default function ArchivedPage() {
  const { data, isLoading, isError } = useNotes({ archived: true });

  return (
    <section>
      {isLoading && <p>Loading...</p>}
      {isError && <p>There was an error loading your notes.</p>}
      <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ py: 4 }}>
          {data!.map(n => (
            <Grid key={n.id} size={{ xs: 4, sm: 4, md: 4 }}>
              <NoteCard note={n} />
            </Grid>
          ))}
        </Grid>
    </section>
  );
}
