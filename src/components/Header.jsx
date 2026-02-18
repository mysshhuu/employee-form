import { AppBar, Toolbar, IconButton } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import { useDispatch } from "react-redux";
import { toggleTheme } from "../features/themeSlice";
import logo from "../assets/newgen-logo.png";

function Header() {
  const dispatch = useDispatch();

  return (
    <AppBar position="static" sx={{ backgroundColor: "#b35c00" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* LEFT SIDE LOGO IMAGE */}
        <img 
          src={logo} 
          alt="newgen logo" 
          style={{ height: 65 }}
        />

        {/* RIGHT SIDE DARK MODE BUTTON */}
        <IconButton 
          color="inherit" 
          onClick={() => dispatch(toggleTheme())}
        >
          <Brightness4Icon />
        </IconButton>

      </Toolbar>
    </AppBar>
  );
}

export default Header;
