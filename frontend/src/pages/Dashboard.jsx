import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const res = await api.get("/me");
      setUser(res.data);
    } catch (err) {
      localStorage.removeItem("token");
      window.location.href = "/";
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {}

    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px] text-center">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

        {user ? (
          <>
            <p className="text-lg">
              Halo, <span className="font-semibold">{user.name}</span> 👋
            </p>
            <p className="text-gray-600">{user.email}</p>
          </>
        ) : (
          <p className="text-gray-500">Loading...</p>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
}