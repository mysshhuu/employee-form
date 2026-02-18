import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  CircularProgress
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import { saveEmployee } from "../features/formSlice";
import { useCSC } from "../hooks/useCSC";
import ReusableSelect from "../components/reusableSelect";

import sideImage from "../assets/form-image.jpg";

function EmployeeForm() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const savedData = useSelector((state) => state.employee.data);

  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid },
    reset
  } = useForm({
    mode: "onChange",
    defaultValues: savedData || {
      fullName: "",
      dob: "",
      country: "",
      state: "",
      city: ""
    }
  });

  // Load saved data when editing
  useEffect(() => {
    if (savedData) {
      reset(savedData);
    }
  }, [savedData, reset]);

  const selectedCountry = watch("country");
  const selectedState = watch("state");

  const { countries, states, cities, loading } =
    useCSC(selectedCountry, selectedState);

  // AGE LIMITS
  const today = new Date();

  const maxDate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  ).toISOString().split("T")[0];

  const minDate = new Date(
    today.getFullYear() - 65,
    today.getMonth(),
    today.getDate()
  ).toISOString().split("T")[0];

  const onSubmit = (data) => {
    dispatch(saveEmployee(data));
    navigate("/summary");
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>
      {/* LEFT IMAGE */}
      {!isMobile && (
        <Box sx={{ width: "45%" }}>
          <img
            src={sideImage}
            alt="Employee"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        </Box>
      )}

      {/* RIGHT FORM */}
      <Box
        sx={{
          width: isMobile ? "100%" : "55%",
          p: 5,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}
      >
        <Typography variant="h4" gutterBottom>
          Employee Details
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* FULL NAME */}
          <Controller
            name="fullName"
            control={control}
            rules={{
              required: "Full Name is required",
              pattern: {
                value: /^[A-Za-z ]+$/,
                message: "Only letters allowed"
              }
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Full Name"
                fullWidth
                margin="normal"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          {/* DOB */}
          <Controller
            name="dob"
            control={control}
            rules={{
              required: "Date of Birth is required",
              validate: (value) => {
                const date = new Date(value);
                if (date > new Date(maxDate))
                  return "Must be at least 18 years old";
                if (date < new Date(minDate))
                  return "Age cannot exceed 65 years";
                return true;
              }
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                type="date"
                label="Date of Birth"
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: minDate, max: maxDate }}
                fullWidth
                margin="normal"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          {/* COUNTRY */}
         <Controller
  name="country"
  control={control}
  render={({ field }) => (
    <ReusableSelect
      label="Country"
      value={field.value}
      onChange={field.onChange}
      options={countries}
      loading={loading}
      disabled={false}
    />
  )}
/>


          {/* STATE */}
          <Controller
  name="state"
  control={control}
  render={({ field }) => (
    <ReusableSelect
      label="State"
      value={field.value}
      onChange={field.onChange}
      options={states}
      loading={loading}
      disabled={!selectedCountry}
    />
  )}
/>


          {/* CITY */}
          <Controller
  name="city"
  control={control}
  render={({ field }) => (
    <ReusableSelect
      label="City"
      value={field.value}
      onChange={field.onChange}
      options={cities}
      loading={loading}
      disabled={!selectedState}
    />
  )}
/>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={!isValid}
            sx={{
              mt: 4,
              backgroundColor: "#1e1660",
              "&:hover": {
                backgroundColor: "#140f4a"
              }
            }}
          >
            Submit
          </Button>
        </form>
      </Box>
    </Box>
  );
}

export default EmployeeForm;
