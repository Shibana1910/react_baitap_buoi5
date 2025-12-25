import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const drawerWidth = 240;

const Dashboard = () => {
  return (
    <Box sx={{ display: "flex" }}>
      {/* SIDEBAR */}
      <Sidebar drawerWidth={drawerWidth} />

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`, // <<< ĐẨY CONTENT QUA PHẢI
        }}
      >
        <Header drawerWidth={drawerWidth} />

        {/* CHỪA CHỖ CHO APPBAR */}
        <Toolbar />

        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
