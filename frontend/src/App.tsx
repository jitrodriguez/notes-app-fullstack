import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import AppBar from '@mui/material/AppBar';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Container from "@mui/material/Container";
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import ArchivedPage from "./pages/ArchivedPage";
import NotesPage from "./pages/NotesPage";
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';



export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const value = location.pathname.startsWith("/archived") ? "archived" : "active";

  const onChange = (_: any, newValue: "active" | "archived") => {
    navigate(newValue === "active" ? "/notes" : "/archived");
  };
  return (
    <>
      <AppBar position="sticky" color="default" elevation={0}
        sx={{ display: 'flex', justifyContent: 'center', p: '10px 0' }}
      >
        <Typography variant="h6" align="center" sx={{ fontWeight: 600 }}>Notes App</Typography>
      </AppBar>
      <Box sx={{ pb: 8 }}>
        <Container maxWidth="md" sx={{ py: 2 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/notes" replace />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/archived" element={<ArchivedPage />} />
          </Routes>
        </Container>
      </Box>
      <Paper sx={{ position: "fixed", left: 0, right: 0, bottom: 0 }} elevation={3}>
        <BottomNavigation showLabels value={value} onChange={onChange}>
          <BottomNavigationAction label="Active" value="active" icon={<LightbulbOutlinedIcon />} />
          <BottomNavigationAction label="Archived" value="archived" icon={<ArchiveOutlinedIcon />} />
        </BottomNavigation>
      </Paper>
    </>
  );
}
