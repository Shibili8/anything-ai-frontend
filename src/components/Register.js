import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    setError("");
    if ( role ===""){
        setError("Role Should be either USER or ADMIN")
    }
    else{
        try {
      await API.post("/auth/register", {
        email,
        password,
        role
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
    }
    
  };

  return (
    <div className="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold text-center mb-6">
        Register
      </h2>

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <select
        className="w-full border p-2 mb-4 rounded"
        value={role}
        placeholder="Select your role"
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="">Select your Role</option>
        <option value="user">USER</option>
        <option value="admin">ADMIN</option>
      </select>

      <button
        onClick={handleRegister}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Register
      </button>

      
      {error && (
        <p className="text-red-600 text-sm mt-3 text-center">
          {error}
        </p>
      )}
    </div>
  );
};

export default Register;
