import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

import EmployeeForm from "./pages/EmployeeForm";
import SummaryPage from "./pages/SummaryPage";
import Header from "./components/Header";

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light"
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Routes>
        <Route path="/" element={<EmployeeForm />} />
        <Route path="/summary" element={<SummaryPage />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
