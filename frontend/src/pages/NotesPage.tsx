import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import { useNotes } from "../api/useNotes";

export default function NotesPage() {
  const { data, isLoading, isError } = useNotes({ archived: false });

  return (
    <section>
      <h2>Active notes</h2>
      <NoteForm />
      {isLoading && <p>Loading...</p>}
      {isError && <p>There was an error loading your notes</p>}
      <div>
        {data?.map((n) => <NoteCard key={n.id} note={n} />)}
      </div>
    </section>
  );
}
