import { Chip, Stack, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button, Autocomplete, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useAddCategoriesToNote, useRemoveCategoryFromNote } from "../api/useNotes";
import { useState } from "react";
import { useCategories, useCreateCategory, type Category } from "../api/useCategories";


export default function CategoriesChips({ noteId, categories }: { noteId: number; categories: { category: { id:number; name:string } }[] }) {
  const remove = useRemoveCategoryFromNote();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap", rowGap: 1 }}>
        {categories.map((nc) => (
          <Chip
            key={nc.category.id}
            label={nc.category.name}
            onDelete={() => remove.mutate({ noteId, categoryId: nc.category.id })}
            size="small"
            title={nc.category.name}
            sx={{
              maxWidth: 100,
              '& .MuiChip-label': {
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 130,
              },
            }}
          />
        ))}
        <IconButton aria-label="Add category" size="small" onClick={() => setOpen(true)}>
          <AddIcon fontSize="small" />
        </IconButton>
      </Stack>
      {open && <AddCategoriesDialog noteId={noteId} onClose={() => setOpen(false)} />}
    </>
  );
}

function AddCategoriesDialog({ noteId, onClose }: { noteId: number; onClose: () => void }) {
  const create = useCreateCategory();
  const { data: cats = [] } = useCategories();
  const add = useAddCategoriesToNote();
  const [value, setValue] = useState<Array<Category | string>>([]);

  const save = async () => {
    if (!value.length) return onClose();

    const existing = value.filter((v): v is Category => typeof v !== "string");
    const newNames = value
      .filter((v): v is string => typeof v === "string")
      .map((s) => s.trim())
      .filter(Boolean);

    const created = await Promise.all(newNames.map((n) => create.mutateAsync(n)));

    const ids = [...existing.map((c) => c.id), ...created.map((c) => c.id)];
    add.mutate(
      { noteId, categoryIds: ids },
      { onSuccess: onClose }
    );
  };

  return (
    <Dialog open onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{pb:0}}>Add categories</DialogTitle>
      <DialogContent>
        <Autocomplete
          sx={{ mt: 2 }}
          multiple
          freeSolo
          options={cats}
          getOptionLabel={(o) => (typeof o === "string" ? o : o.name)}
          value={value}
          onChange={(_, items) => setValue(items)}
          renderInput={(p) => <TextField {...p} label="Write and press Enter" />}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={save} variant="contained" disabled={add.isPending || create.isPending}>
          {(add.isPending || create.isPending) ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
