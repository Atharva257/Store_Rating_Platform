import {
  Drawer,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

import {
  useNavigate
} from "react-router-dom";

const Sidebar = () => {

  const navigate =
    useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 220,
        "& .MuiDrawer-paper": {
          width: 220,
          boxSizing: "border-box"
        }
      }}
    >
      <List>

        <ListItemButton
          onClick={() =>
            navigate("/admin")
          }
        >
          <ListItemText
            primary="Dashboard"
          />
        </ListItemButton>

        <ListItemButton
          onClick={() =>
            navigate(
              "/admin/users"
            )
          }
        >
          <ListItemText
            primary="Users"
          />
        </ListItemButton>

        <ListItemButton
          onClick={() =>
            navigate(
              "/admin/stores"
            )
          }
        >
          <ListItemText
            primary="Stores"
          />
        </ListItemButton>

      </List>
    </Drawer>
  );
};

export default Sidebar;