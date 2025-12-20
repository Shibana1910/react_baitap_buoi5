import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLogin");
    navigate("/login");
  };

  return (
    <div className="header">
      <strong>Dashboard</strong>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Header;
