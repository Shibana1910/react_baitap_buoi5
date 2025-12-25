import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ drawerWidth }) => {
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar /> {/* chừa chỗ cho AppBar */}

      <List>
        <ListItemButton onClick={() => navigate("/dashboard/products")}>
          <ListItemText primary="Quản lý sản phẩm" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/dashboard/users")}>
          <ListItemText primary="Quản lý users" />
        </ListItemButton>
      </List>
    </Drawer>
  );
};

export default Sidebar;
