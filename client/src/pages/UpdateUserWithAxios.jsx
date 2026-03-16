import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000/api";

const UpdateUserWithAxios = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/getone/${id}`)
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        alert("User not found");
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${API_URL}/update/${id}`, { name, email });
      if (response.data) {
        alert("User updated successfully!");
        navigate("/"); 
      }
    } catch (error) {
      console.error("Update failed:", error);
      alert(error.response?.data?.message || "Failed to update user");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Update User</h2>
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text" value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full p-2 mt-1 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Name" required
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border w-full p-2 mt-1 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Email" required
          />
        </div>
        <div className="flex justify-between items-center">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                Update User
            </button>
            <button type="button" onClick={() => navigate("/")} className="text-gray-500 hover:underline">
                Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUserWithAxios;