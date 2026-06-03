import {
  AppBar,
  Toolbar,
  Typography,
  Button,
} from "@mui/material";

import { useAuth } from "../hooks/useAuth";

const Navbar = () => {

  const{ user, logout } = useAuth();

  return (
    <AppBar
      position="static"
      elevation={1}
    >
      <Toolbar>

        <Typography
          sx={{ flexGrow: 1 }}
          variant="h6"
        >
          Store Rating Platform
        </Typography>

        <Typography
          sx={{
            mr: 3
          }}
        >
          {user?.role}
        </Typography>

        <Button
          color="inherit"
          onClick={logout}
        >
          Logout
        </Button>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;