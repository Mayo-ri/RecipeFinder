import { NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

function AuthButton() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return user ? (
    <button
      onClick={handleSignOut}
      className="bg-red-500 text-white font-semibold px-4 py-2 rounded-full transition mr-5">
      Sign Out
    </button>
  ) : (
    <div>
      <NavLink
        to="/login"
        className={({ isActive }) =>
          isActive
            ? "bg-green-500 text-white font-semibold px-4 py-2 rounded-full transition mr-5"
            : "bg-white text-black font-semibold px-4 py-2 rounded-full hover:bg-green-500 hover:text-white transition mr-4-5 "
        }
      >
        Login
      </NavLink>
      <NavLink
        to="/signup"
        className={({ isActive }) =>
          isActive
            ? "bg-green-500 text-white font-semibold px-4 py-2 rounded-full transition"
            : "bg-white text-green-500 font-semibold px-4 py-2 rounded-full hover:bg-green-500 hover:text-white transition"
        }
      >
        Signup
      </NavLink>
    </div>
  );
}

export default AuthButton;

