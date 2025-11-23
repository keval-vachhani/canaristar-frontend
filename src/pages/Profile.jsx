import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-[88vh] flex flex-col items-center gap-5 p-5">
      <h2>Profile</h2>

      <button
        onClick={handleLogout}
        className="bg-red-500 rounded-lg text-white py-1 px-3"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
