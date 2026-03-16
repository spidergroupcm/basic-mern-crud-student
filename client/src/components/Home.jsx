import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000/api";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Logic
  const fetchUsers = async (signal) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/getall`, { signal });
      
      if (!res.ok) throw new Error("Failed to fetch data");
      
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Failed to fetch users:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal);

    return () => controller.abort(); // Cleanup on unmount
  }, []);

  // Delete Logic
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
      
      if (res.ok) {
        // Optimistic UI update: remove from state immediately
        setUsers((prev) => prev.filter((user) => user._id !== id));
      } else {
        alert("Failed to delete user from server.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error connecting to the server");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold text-center mb-6">User Management</h1>
        <button
          className="bg-yellow-400 mb-5 text-gray-800 px-6 py-2 font-bold rounded-lg hover:bg-yellow-500 shadow-md transition-all"
          onClick={() => navigate("/create-user")}
        >
          + Create New User
        </button>
      </div>
      
      <div className="max-w-3xl mx-auto grid gap-4">
        {loading ? (
          <p className="text-center text-gray-500 animate-pulse">Loading users...</p>
        ) : users.length > 0 ? (
          users.map((user) => (
            <div key={user._id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center hover:shadow-md transition-shadow">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
              <div className="flex gap-3">
                <button
                  className="text-blue-600 font-medium hover:underline"
                  onClick={() => navigate(`/update/${user._id}`)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-50 text-red-600 px-3 py-1 rounded-md hover:bg-red-100 transition-colors"
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center bg-white p-10 rounded-xl shadow-inner">
             <p className="text-gray-400">No users found in the database.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;