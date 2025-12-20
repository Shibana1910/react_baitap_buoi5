import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <Link to="/dashboard/products">Quản lý sản phẩm</Link>
      <Link to="/dashboard/users">Quản lý users</Link>
    </div>
  );
};

export default Sidebar;
