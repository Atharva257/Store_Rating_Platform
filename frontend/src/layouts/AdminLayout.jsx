import { Box } from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <Box sx={{ display: "flex" }}>
        <Sidebar />

        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            ml: "220px",
            minHeight: "100vh",
            backgroundColor: "#F1F5F9",
          }}
        >
          {children}
        </Box>
      </Box>
    </>
  );
};

export default AdminLayout;