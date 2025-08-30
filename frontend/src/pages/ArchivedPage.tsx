import NoteCard from "../components/NoteCard";
import { useNotes } from "../api/useNotes";

export default function ArchivedPage() {
  const { data, isLoading, isError } = useNotes({ archived: true });

  return (
    <section>
      <h2>Archived notes</h2>
      {isLoading && <p>Loading...</p>}
      {isError && <p>There was an error loading your notes.</p>}
      <div>
        {data?.map((n) => <NoteCard key={n.id} note={n} />)}
      </div>
    </section>
  );
}
