import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Paper } from "@mui/material";
import { clearEmployee } from "../features/formSlice";

function SummaryPage() {
  const employee = useSelector((state) => state.employee.data);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate("/");
  };

  const handleClear = () => {
    dispatch(clearEmployee());
    localStorage.removeItem("employeeData");
    navigate("/");
  };

  if (!employee.fullName) {
    return (
      <Box p={4}>
        <Typography>No data found</Typography>
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Summary
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography><b>Full Name:</b> {employee.fullName}</Typography>
        <Typography><b>Date of Birth:</b> {employee.dob}</Typography>
        <Typography><b>Country:</b> {employee.country}</Typography>
        <Typography><b>State:</b> {employee.state}</Typography>
        <Typography><b>City:</b> {employee.city}</Typography>
      </Paper>

      <Button
        variant="contained"
        sx={{ mr: 2 }}
        onClick={handleEdit}
      >
        Edit
      </Button>

      <Button
        variant="contained"
        color="error"
        onClick={handleClear}
      >
        Clear
      </Button>
    </Box>
  );
}

export default SummaryPage;
