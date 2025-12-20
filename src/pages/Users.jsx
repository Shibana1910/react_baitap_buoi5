const Users = () => {
  const users = [
    { id: 1, name: "Nguyen Van Thanh", email: "1@gmail.com" },
    { id: 2, name: "shiba", email: "2@gmail.com" },
    { id: 3, name: "shibana", email: "3@gmail.com" },
    { id: 4, name: "thanh ", email: "4@gmail.com" },
  ];

  return (
    <div>
      <h2>Quản lý users</h2>
      <ul style={styles.list}>
        {users.map((u) => (
          <li key={u.id} style={styles.item}>
            <strong>{u.name}</strong> – {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    background: "#fff",
    marginBottom: "8px",
    padding: "10px",
    borderRadius: "4px",
  },
};

export default Users;
