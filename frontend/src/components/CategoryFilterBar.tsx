import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useCategories } from "../api/useCategories";

export default function CategoryFilterBar({
  value, onChange,
}: { value: number[]; onChange: (ids: number[]) => void }) {
  const { data: cats = [] } = useCategories();

  return (
    <Box sx={{ mb: 2 }}>
      <Autocomplete
        multiple
        options={cats}
        getOptionLabel={(o) => o.name}
        value={cats.filter(c => value.includes(c.id))}
        onChange={(_, items) => onChange(items.map(i => i.id))}
        renderInput={(params) => <TextField {...params} size="small" label="Filter by category" />}
      />
    </Box>
  );
}
