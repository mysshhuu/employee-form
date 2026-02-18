import { TextField, MenuItem, CircularProgress } from "@mui/material";

function ReusableSelect({
  label,
  value,
  onChange,
  options,
  loading,
  disabled
}) {
  return (
    <TextField
      select
      label={label}
      value={value || ""}
      onChange={onChange}
      fullWidth
      margin="normal"
      disabled={disabled}
    >
      {loading ? (
        <MenuItem>
          <CircularProgress size={20} />
        </MenuItem>
      ) : (
        options?.map((option) => (
          <MenuItem
            key={option?.name || option}
            value={option?.name || option}
          >
            {option?.name || option}
          </MenuItem>
        ))
      )}
    </TextField>
  );
}

export default ReusableSelect;
