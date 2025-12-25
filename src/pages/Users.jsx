import {
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

const Users = () => {
  const users = [
    { id: 1, name: "Nguyen Van A", email: "a@gmail.com" },
    { id: 2, name: "Tran Thi B", email: "b@gmail.com" },
    { id: 3, name: "Le Van C", email: "c@gmail.com" },
    { id: 4, name: "Pham Thi D", email: "d@gmail.com" },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Quản lý users
      </Typography>

      <List>
        {users.map((u) => (
          <ListItem key={u.id} divider>
            <ListItemText
              primary={u.name}
              secondary={u.email}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default Users;
